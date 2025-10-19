import { LevelScore } from './level';

/**
 * User progress data
 */
export interface GameProgress {
  currentLevel: number;
  completedLevels: number[];
  levelScores: Record<number, LevelScore>;
  unlockedAchievements: string[];
}

/**
 * User statistics
 */
export interface GameStatistics {
  totalPlayTime: number; // milliseconds
  totalMoves: number;
  totalLevelsCompleted: number;
  totalStarsEarned: number;
  averageStarsPerLevel: number;
  efficiencyRating: number; // 0-100
  firstPlayedAt: number; // timestamp
  lastPlayedAt: number; // timestamp
}

/**
 * User preferences
 */
export interface GamePreferences {
  showHints: boolean;
  showCheatSheet: boolean;
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  animationsEnabled: boolean;
}

/**
 * Complete persisted state
 */
export interface PersistedGameState {
  version: number;
  progress: GameProgress;
  statistics: GameStatistics;
  preferences: GamePreferences;
}
