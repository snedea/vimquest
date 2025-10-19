import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GameProgress, GameStatistics, GamePreferences } from '@/types/game';
import { LevelScore } from '@/types/level';

interface GameStore {
  // State
  progress: GameProgress;
  statistics: GameStatistics;
  preferences: GamePreferences;

  // Actions
  completeLevel: (levelId: number, stars: 1 | 2 | 3, moves: number, timeSeconds: number) => void;
  unlockAchievements: (achievementIds: string[]) => void;
  updatePreferences: (prefs: Partial<GamePreferences>) => void;
  resetProgress: () => void;
}

const initialProgress: GameProgress = {
  currentLevel: 1,
  completedLevels: [],
  levelScores: {},
  unlockedAchievements: [],
};

const initialStatistics: GameStatistics = {
  totalPlayTime: 0,
  totalMoves: 0,
  totalLevelsCompleted: 0,
  totalStarsEarned: 0,
  averageStarsPerLevel: 0,
  efficiencyRating: 0,
  firstPlayedAt: Date.now(),
  lastPlayedAt: Date.now(),
};

const initialPreferences: GamePreferences = {
  showHints: true,
  showCheatSheet: false,
  theme: 'dark',
  soundEnabled: false,
  animationsEnabled: true,
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      // State
      progress: initialProgress,
      statistics: initialStatistics,
      preferences: initialPreferences,

      // Actions
      completeLevel(levelId, stars, moves, timeSeconds) {
        const state = get();

        // Update level score
        const previousScore = state.progress.levelScores[levelId];
        const newScore: LevelScore = {
          stars,
          moves,
          timeSeconds,
          completedAt: Date.now(),
          attempts: (previousScore?.attempts || 0) + 1,
        };

        // Only update if this is a better score or first completion
        const shouldUpdate =
          !previousScore || stars > previousScore.stars || moves < previousScore.moves;

        if (!shouldUpdate && previousScore) {
          // Still increment attempts
          set({
            progress: {
              ...state.progress,
              levelScores: {
                ...state.progress.levelScores,
                [levelId]: {
                  ...previousScore,
                  attempts: previousScore.attempts + 1,
                },
              },
            },
          });
          return;
        }

        // Update completed levels
        const completedLevels = state.progress.completedLevels.includes(levelId)
          ? state.progress.completedLevels
          : [...state.progress.completedLevels, levelId].sort((a, b) => a - b);

        // Calculate statistics
        const starDiff = stars - (previousScore?.stars || 0);
        const totalStarsEarned = state.statistics.totalStarsEarned + starDiff;
        const totalMoves = state.statistics.totalMoves + moves;
        const totalLevelsCompleted = completedLevels.length;
        const averageStarsPerLevel = totalStarsEarned / totalLevelsCompleted;

        set({
          progress: {
            ...state.progress,
            completedLevels,
            levelScores: {
              ...state.progress.levelScores,
              [levelId]: newScore,
            },
            currentLevel: Math.max(state.progress.currentLevel, levelId + 1),
          },
          statistics: {
            ...state.statistics,
            totalMoves,
            totalLevelsCompleted,
            totalStarsEarned,
            averageStarsPerLevel,
            totalPlayTime: state.statistics.totalPlayTime + timeSeconds * 1000,
            lastPlayedAt: Date.now(),
          },
        });
      },

      unlockAchievements(achievementIds) {
        const state = get();
        const newUnlocked = achievementIds.filter(
          (id) => !state.progress.unlockedAchievements.includes(id)
        );

        if (newUnlocked.length > 0) {
          set({
            progress: {
              ...state.progress,
              unlockedAchievements: [...state.progress.unlockedAchievements, ...newUnlocked],
            },
          });
        }
      },

      updatePreferences(prefs) {
        set({
          preferences: {
            ...get().preferences,
            ...prefs,
          },
        });
      },

      resetProgress() {
        if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
          set({
            progress: initialProgress,
            statistics: {
              ...initialStatistics,
              firstPlayedAt: Date.now(),
              lastPlayedAt: Date.now(),
            },
          });
        }
      },
    }),
    {
      name: 'vimquest-storage',
      version: 1,
      partialize: (state) => ({
        progress: state.progress,
        statistics: state.statistics,
        preferences: state.preferences,
      }),
    }
  )
);
