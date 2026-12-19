import { db, handleFirestoreError, OperationType } from './firebaseClient';
import {
  collection,
  getDocs,
  setDoc,
  doc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  serverTimestamp,
  DocumentData,
} from 'firebase/firestore';
import { GameMode, HallOfFameEntry, LeaderboardTimeFilter } from '../types';
import { ROUNDS_PER_GAME, ROUND_DURATION_SECONDS } from '../constants';

const HALL_OF_FAME_COLLECTION = 'hall_of_fame';
const TOP_ENTRIES_LIMIT = 10;
const RECENT_QUERY_LIMIT = 200;
const LEGACY_SCAN_LIMIT = 150;
const FALLBACK_QUERY_LIMIT = 250; // Matches firestore.rules allow list cap
const CACHE_TTL_MS = 60_000;

export const MAX_PLAYER_NAME_LENGTH = 15;
const MAX_SCORE = ROUNDS_PER_GAME;
const MAX_TIME_LEFT = ROUNDS_PER_GAME * ROUND_DURATION_SECONDS;

interface CacheItem {
  entries: HallOfFameEntry[];
  fetchedAt: number;
}

const leaderboardCache = new Map<string, CacheItem>();

export function clearLeaderboardCache(): void {
  leaderboardCache.clear();
}

function isMissingIndexError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const errObj = error as { code?: string; message?: string };
  if (errObj.code === 'failed-precondition') return true;
  if (typeof errObj.message === 'string' && errObj.message.toLowerCase().includes('index')) {
    return true;
  }
  return false;
}

function generateValidEntryId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const length = 20;
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);
    let id = '';
    for (let i = 0; i < length; i++) {
      id += chars[bytes[i] % chars.length];
    }
    return id;
  }
  let id = '';
  for (let i = 0; i < length; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
}

export function parseEntryDate(dateStr: string): Date | null {
  if (!dateStr || typeof dateStr !== 'string') return null;

  // Handle unambiguous ISO strings first (YYYY-MM-DD...)
  if (/^\d{4}-\d{2}-\d{2}/.test(dateStr)) {
    const isoDate = new Date(dateStr);
    if (!isNaN(isoDate.getTime())) return isoDate;
  }

  // Handle legacy slash-separated locale strings (DD/MM/YYYY or MM/DD/YYYY)
  const slashMatch = dateStr.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (slashMatch) {
    const first = parseInt(slashMatch[1], 10);
    const second = parseInt(slashMatch[2], 10);
    const year = parseInt(slashMatch[3], 10);

    if (first > 12 && second <= 12) {
      // Unambiguously DD/MM/YYYY
      const d = new Date(year, second - 1, first);
      if (!isNaN(d.getTime())) return d;
    } else if (second > 12 && first <= 12) {
      // Unambiguously MM/DD/YYYY
      const d = new Date(year, first - 1, second);
      if (!isNaN(d.getTime())) return d;
    }
  }

  const parsed = new Date(dateStr);
  if (!isNaN(parsed.getTime())) return parsed;

  return null;
}

function getEntryTimestampMs(data: DocumentData): number {
  if (data.createdAt && typeof data.createdAt.toMillis === 'function') {
    return data.createdAt.toMillis();
  }
  if (typeof data.date === 'string') {
    const parsed = parseEntryDate(data.date);
    if (parsed) return parsed.getTime();
  }
  return 0;
}

function mapDocToEntry(id: string, data: DocumentData): HallOfFameEntry {
  const createdAtMs = getEntryTimestampMs(data);
  const dateDisplay =
    typeof data.date === 'string' && data.date.length > 0
      ? data.date
      : createdAtMs > 0
        ? new Date(createdAtMs).toISOString()
        : '';

  return {
    id,
    name: typeof data.name === 'string' ? data.name : '',
    score: typeof data.score === 'number' ? data.score : 0,
    timeLeft: typeof data.time_left === 'number' ? data.time_left : 0,
    date: dateDisplay,
    createdAtMs,
  };
}

function sortEntries(entries: HallOfFameEntry[]): HallOfFameEntry[] {
  return [...entries].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.timeLeft !== a.timeLeft) return b.timeLeft - a.timeLeft;
    return (b.createdAtMs || 0) - (a.createdAtMs || 0);
  });
}

function getCutoffMillis(timeFilter: LeaderboardTimeFilter): number {
  if (timeFilter === 'allTime') return 0;
  const cutoff = new Date();
  if (timeFilter === 'lastWeek') {
    cutoff.setDate(cutoff.getDate() - 7);
  } else if (timeFilter === 'lastMonth') {
    cutoff.setMonth(cutoff.getMonth() - 1);
  }
  cutoff.setHours(0, 0, 0, 0);
  return cutoff.getTime();
}

async function queryModeTopPool(mode: GameMode, maxDocs: number): Promise<Map<string, { data: DocumentData; entry: HallOfFameEntry }>> {
  const results = new Map<string, { data: DocumentData; entry: HallOfFameEntry }>();
  const colRef = collection(db, HALL_OF_FAME_COLLECTION);

  try {
    const q = query(
      colRef,
      where('game_mode', '==', mode),
      orderBy('score', 'desc'),
      orderBy('time_left', 'desc'),
      limit(Math.min(maxDocs, FALLBACK_QUERY_LIMIT))
    );
    const snapshot = await getDocs(q);
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      results.set(docSnap.id, { data, entry: mapDocToEntry(docSnap.id, data) });
    });
    return results;
  } catch (error) {
    if (!isMissingIndexError(error)) {
      handleFirestoreError(error, OperationType.LIST, HALL_OF_FAME_COLLECTION);
    }

    // Single-field index fallback (never requires a composite index)
    try {
      const fallbackQ = query(
        colRef,
        orderBy('score', 'desc'),
        limit(FALLBACK_QUERY_LIMIT)
      );
      const snapshot = await getDocs(fallbackQ);
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        if (data.game_mode === mode) {
          results.set(docSnap.id, { data, entry: mapDocToEntry(docSnap.id, data) });
        }
      });
      return results;
    } catch (fallbackError) {
      handleFirestoreError(fallbackError, OperationType.LIST, HALL_OF_FAME_COLLECTION);
    }
  }
}

export async function fetchLeaderboard(
  mode: GameMode,
  timeFilter: LeaderboardTimeFilter,
  forceRefresh: boolean = false
): Promise<HallOfFameEntry[]> {
  const cacheKey = `${mode}:${timeFilter}`;
  const cached = leaderboardCache.get(cacheKey);
  if (!forceRefresh && cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.entries;
  }

  let entries: HallOfFameEntry[];

  if (timeFilter === 'allTime') {
    const pool = await queryModeTopPool(mode, TOP_ENTRIES_LIMIT);
    entries = sortEntries(Array.from(pool.values()).map((item) => item.entry)).slice(0, TOP_ENTRIES_LIMIT);
  } else {
    const cutoffMs = getCutoffMillis(timeFilter);
    const cutoffTimestamp = Timestamp.fromMillis(cutoffMs);
    const merged = new Map<string, HallOfFameEntry>();

    // 1. Bounded query for timestamped recent entries (single-field index on createdAt)
    try {
      const recentQ = query(
        collection(db, HALL_OF_FAME_COLLECTION),
        where('createdAt', '>=', cutoffTimestamp),
        orderBy('createdAt', 'desc'),
        limit(RECENT_QUERY_LIMIT)
      );
      const recentSnapshot = await getDocs(recentQ);
      recentSnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        if (data.game_mode === mode) {
          merged.set(docSnap.id, mapDocToEntry(docSnap.id, data));
        }
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, HALL_OF_FAME_COLLECTION);
    }

    // 2. Include legacy entries (saved before createdAt existed) whose date falls within cutoff
    const legacyPool = await queryModeTopPool(mode, LEGACY_SCAN_LIMIT);
    legacyPool.forEach(({ data, entry }, id) => {
      if (merged.has(id)) return;
      if (data.createdAt) return; // Already handled by the createdAt range query
      if ((entry.createdAtMs || 0) >= cutoffMs) {
        merged.set(id, entry);
      }
    });

    entries = sortEntries(Array.from(merged.values())).slice(0, TOP_ENTRIES_LIMIT);
  }

  leaderboardCache.set(cacheKey, { entries, fetchedAt: Date.now() });
  return entries;
}

export async function saveLeaderboardEntry(
  entry: HallOfFameEntry,
  mode: GameMode
): Promise<void> {
  const sanitizedName = entry.name.trim().slice(0, MAX_PLAYER_NAME_LENGTH);
  if (!sanitizedName) {
    throw new Error('Player name is required.');
  }

  const validScore = Math.round(entry.score);
  if (!Number.isInteger(validScore) || validScore < 1 || validScore > MAX_SCORE) {
    throw new Error(`Score must be an integer between 1 and ${MAX_SCORE}.`);
  }

  const validTimeLeft = Math.max(0, Math.min(MAX_TIME_LEFT, Math.round(entry.timeLeft)));
  const entryId = generateValidEntryId();
  const isoDate = new Date().toISOString();
  const docPath = `${HALL_OF_FAME_COLLECTION}/${entryId}`;

  try {
    await setDoc(doc(db, HALL_OF_FAME_COLLECTION, entryId), {
      name: sanitizedName,
      score: validScore,
      time_left: validTimeLeft,
      game_mode: mode,
      date: isoDate,
      createdAt: serverTimestamp(),
    });
    clearLeaderboardCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}
