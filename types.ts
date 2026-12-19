
export interface PrimeMinister {
  id: number;
  name: string;
  party: string;
  termStart: number;
  termEnd: number | null; // Can be null for the current PM
  context: string;
  contextFr?: string;
  contextJa?: string;
  contextEs?: string;
  contextZh?: string;
  contextAr?: string;
  contextHi?: string;
  imageUrl?: string;
  coatOfArmsUrl?: string;
}

export type GameState = 'start' | 'playing' | 'feedback' | 'end' | 'review' | 'privacy' | 'terms' | 'hallOfFame';

export type GameMode = 'year' | 'pm' | 'fact';

export type LeaderboardTimeFilter = 'allTime' | 'lastMonth' | 'lastWeek';

export interface HallOfFameEntry {
  id?: string;
  name: string;
  score: number;
  timeLeft: number;
  date: string;
  createdAtMs?: number;
}

export interface Leaderboards {
  year: HallOfFameEntry[];
  pm: HallOfFameEntry[];
  fact: HallOfFameEntry[];
}

export interface LastYearGuess {
  type: 'year';
  isCorrect: boolean;
  guessedYear: number;
  correctYear: number;
  timedOut?: boolean;
}

export interface LastPMGuess {
  type: 'pm';
  isCorrect: boolean;
  guessedPMId: number;
  correctPMId: number;
  timedOut?: boolean;
}

export interface LastFactGuess {
  type: 'fact';
  isCorrect: boolean;
  guessedPMId: number;
  correctPMId: number;
  timedOut?: boolean;
}

export type AnyLastGuess = LastYearGuess | LastPMGuess | LastFactGuess;

export type EraSelection = 'all' | string;

export interface RoundResult {
  roundNumber: number;
  primeMinister: PrimeMinister;
  guess: AnyLastGuess;
  timeRemaining: number;
  eraName: string;
}

export interface ModePersonalBest {
  bestScore: number;
  bestScoreTotal: number;
  bestAccuracy: number;
  bestTimeLeft: number;
  gamesPlayed: number;
}

export interface EraMasteryRecord {
  answered: number;
  correct: number;
  masteredPmIds: number[];
  bestRunAccuracy: number;
  eraGamesPlayed: number;
}

export interface PlayerProgress {
  totalGamesPlayed: number;
  totalRoundsAnswered: number;
  totalCorrect: number;
  currentStreak: number;
  bestStreak: number;
  lastPlayedAt: string | null;
  modeBests: Record<GameMode, ModePersonalBest>;
  eraMastery: Record<string, EraMasteryRecord>;
}