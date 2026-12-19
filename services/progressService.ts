import { EraMasteryRecord, EraSelection, GameMode, ModePersonalBest, PlayerProgress, RoundResult } from '../types';
import { POLITICAL_ERAS } from '../constants';

const PROGRESS_STORAGE_KEY = 'ukpm_player_progress_v1';

const createEmptyModeBest = (): ModePersonalBest => ({
  bestScore: 0,
  bestScoreTotal: 0,
  bestAccuracy: 0,
  bestTimeLeft: 0,
  gamesPlayed: 0,
});

const createEmptyEraMastery = (): EraMasteryRecord => ({
  answered: 0,
  correct: 0,
  masteredPmIds: [],
  bestRunAccuracy: 0,
  eraGamesPlayed: 0,
});

export const createEmptyProgress = (): PlayerProgress => {
  const eraMastery: Record<string, EraMasteryRecord> = {};
  POLITICAL_ERAS.forEach((era) => {
    eraMastery[era.name] = createEmptyEraMastery();
  });

  return {
    totalGamesPlayed: 0,
    totalRoundsAnswered: 0,
    totalCorrect: 0,
    currentStreak: 0,
    bestStreak: 0,
    lastPlayedAt: null,
    modeBests: {
      fact: createEmptyModeBest(),
      year: createEmptyModeBest(),
      pm: createEmptyModeBest(),
    },
    eraMastery,
  };
};

export const loadPlayerProgress = (): PlayerProgress => {
  const base = createEmptyProgress();
  if (typeof window === 'undefined') return base;

  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;

    const mergedEraMastery: Record<string, EraMasteryRecord> = { ...base.eraMastery };
    if (parsed.eraMastery && typeof parsed.eraMastery === 'object') {
      POLITICAL_ERAS.forEach((era) => {
        const savedEra = parsed.eraMastery?.[era.name];
        if (savedEra) {
          mergedEraMastery[era.name] = {
            answered: Number(savedEra.answered) || 0,
            correct: Number(savedEra.correct) || 0,
            masteredPmIds: Array.isArray(savedEra.masteredPmIds)
              ? Array.from(new Set(savedEra.masteredPmIds.filter((id) => typeof id === 'number')))
              : [],
            bestRunAccuracy: Number(savedEra.bestRunAccuracy) || 0,
            eraGamesPlayed: Number(savedEra.eraGamesPlayed) || 0,
          };
        }
      });
    }

    const mergeMode = (mode: GameMode): ModePersonalBest => {
      const savedMode = parsed.modeBests?.[mode];
      if (!savedMode) return createEmptyModeBest();
      return {
        bestScore: Number(savedMode.bestScore) || 0,
        bestScoreTotal: Number(savedMode.bestScoreTotal) || 0,
        bestAccuracy: Number(savedMode.bestAccuracy) || 0,
        bestTimeLeft: Number(savedMode.bestTimeLeft) || 0,
        gamesPlayed: Number(savedMode.gamesPlayed) || 0,
      };
    };

    return {
      totalGamesPlayed: Number(parsed.totalGamesPlayed) || 0,
      totalRoundsAnswered: Number(parsed.totalRoundsAnswered) || 0,
      totalCorrect: Number(parsed.totalCorrect) || 0,
      currentStreak: Number(parsed.currentStreak) || 0,
      bestStreak: Number(parsed.bestStreak) || 0,
      lastPlayedAt: typeof parsed.lastPlayedAt === 'string' ? parsed.lastPlayedAt : null,
      modeBests: {
        fact: mergeMode('fact'),
        year: mergeMode('year'),
        pm: mergeMode('pm'),
      },
      eraMastery: mergedEraMastery,
    };
  } catch {
    return base;
  }
};

const savePlayerProgress = (progress: PlayerProgress): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private browsing write errors
  }
};

export const recordRoundProgress = (
  current: PlayerProgress,
  result: RoundResult
): PlayerProgress => {
  const isCorrect = result.guess.isCorrect;
  const nextCurrentStreak = isCorrect ? current.currentStreak + 1 : 0;
  const nextBestStreak = Math.max(current.bestStreak, nextCurrentStreak);

  const existingEra = current.eraMastery[result.eraName] || createEmptyEraMastery();
  const nextMasteredIds =
    isCorrect && !existingEra.masteredPmIds.includes(result.primeMinister.id)
      ? [...existingEra.masteredPmIds, result.primeMinister.id]
      : existingEra.masteredPmIds;

  const updated: PlayerProgress = {
    ...current,
    totalRoundsAnswered: current.totalRoundsAnswered + 1,
    totalCorrect: current.totalCorrect + (isCorrect ? 1 : 0),
    currentStreak: nextCurrentStreak,
    bestStreak: nextBestStreak,
    lastPlayedAt: new Date().toISOString(),
    eraMastery: {
      ...current.eraMastery,
      [result.eraName]: {
        ...existingEra,
        answered: existingEra.answered + 1,
        correct: existingEra.correct + (isCorrect ? 1 : 0),
        masteredPmIds: nextMasteredIds,
      },
    },
  };

  savePlayerProgress(updated);
  return updated;
};

export interface CompletedGameSummary {
  progress: PlayerProgress;
  isNewModeBest: boolean;
  isNewEraBest: boolean;
}

export const recordCompletedGame = (
  current: PlayerProgress,
  gameMode: GameMode,
  selectedEra: EraSelection,
  score: number,
  totalRounds: number,
  totalTimeLeft: number
): CompletedGameSummary => {
  const accuracy = totalRounds > 0 ? Math.round((score / totalRounds) * 100) : 0;
  const prevModeBest = current.modeBests[gameMode] || createEmptyModeBest();

  const isBetterModeRun =
    prevModeBest.gamesPlayed === 0 ||
    accuracy > prevModeBest.bestAccuracy ||
    (accuracy === prevModeBest.bestAccuracy && score > prevModeBest.bestScore) ||
    (accuracy === prevModeBest.bestAccuracy &&
      score === prevModeBest.bestScore &&
      totalTimeLeft > prevModeBest.bestTimeLeft);

  const nextModeBest: ModePersonalBest = {
    bestScore: isBetterModeRun ? score : prevModeBest.bestScore,
    bestScoreTotal: isBetterModeRun ? totalRounds : prevModeBest.bestScoreTotal,
    bestAccuracy: isBetterModeRun ? accuracy : prevModeBest.bestAccuracy,
    bestTimeLeft: isBetterModeRun ? totalTimeLeft : prevModeBest.bestTimeLeft,
    gamesPlayed: prevModeBest.gamesPlayed + 1,
  };

  let isNewEraBest = false;
  const nextEraMastery = { ...current.eraMastery };

  if (selectedEra !== 'all') {
    const prevEra = nextEraMastery[selectedEra] || createEmptyEraMastery();
    isNewEraBest = (prevEra.eraGamesPlayed === 0 && score > 0) || accuracy > prevEra.bestRunAccuracy;
    nextEraMastery[selectedEra] = {
      ...prevEra,
      bestRunAccuracy: Math.max(prevEra.bestRunAccuracy, accuracy),
      eraGamesPlayed: prevEra.eraGamesPlayed + 1,
    };
  }

  const updated: PlayerProgress = {
    ...current,
    totalGamesPlayed: current.totalGamesPlayed + 1,
    lastPlayedAt: new Date().toISOString(),
    modeBests: {
      ...current.modeBests,
      [gameMode]: nextModeBest,
    },
    eraMastery: nextEraMastery,
  };

  savePlayerProgress(updated);

  return {
    progress: updated,
    isNewModeBest: isBetterModeRun && score > 0,
    isNewEraBest,
  };
};

export const resetPlayerProgress = (): PlayerProgress => {
  const empty = createEmptyProgress();
  savePlayerProgress(empty);
  return empty;
};

export type MasteryTier = 'unexplored' | 'apprentice' | 'scholar' | 'historian' | 'master';

export const getEraMasteryTier = (
  record: EraMasteryRecord | undefined,
  totalPMsInEra: number
): { tier: MasteryTier; masteryPercent: number; accuracyPercent: number } => {
  if (!record || record.answered === 0) {
    return { tier: 'unexplored', masteryPercent: 0, accuracyPercent: 0 };
  }
  const accuracyPercent = Math.round((record.correct / record.answered) * 100);
  const coveragePercent =
    totalPMsInEra > 0 ? Math.min(100, Math.round((record.masteredPmIds.length / totalPMsInEra) * 100)) : 0;
  // Blend PM coverage (60%) and accuracy (40%) so mastery reflects both breadth and precision
  const masteryPercent = Math.round(coveragePercent * 0.6 + accuracyPercent * 0.4);

  if (coveragePercent >= 90 && accuracyPercent >= 85) {
    return { tier: 'master', masteryPercent, accuracyPercent };
  }
  if (masteryPercent >= 70) {
    return { tier: 'historian', masteryPercent, accuracyPercent };
  }
  if (masteryPercent >= 40) {
    return { tier: 'scholar', masteryPercent, accuracyPercent };
  }
  return { tier: 'apprentice', masteryPercent, accuracyPercent };
};
