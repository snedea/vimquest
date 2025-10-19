import { create } from 'zustand';
import { Command, VimMode } from '@/types/vim';

interface LevelStore {
  // State
  currentLevelId: number | null;
  sessionStartTime: number | null;
  moveCount: number;
  commandHistory: Command[];
  hintsViewed: number;
  isComplete: boolean;
  currentMode: VimMode;
  currentText: string;

  // Actions
  startLevel: (levelId: number) => void;
  recordCommand: (command: Command) => void;
  setMode: (mode: VimMode) => void;
  setCurrentText: (text: string) => void;
  viewHint: () => void;
  completeLevel: () => void;
  resetLevel: () => void;
}

export const useLevelStore = create<LevelStore>((set, get) => ({
  // State
  currentLevelId: null,
  sessionStartTime: null,
  moveCount: 0,
  commandHistory: [],
  hintsViewed: 0,
  isComplete: false,
  currentMode: 'normal',
  currentText: '',

  // Actions
  startLevel(levelId) {
    set({
      currentLevelId: levelId,
      sessionStartTime: Date.now(),
      moveCount: 0,
      commandHistory: [],
      hintsViewed: 0,
      isComplete: false,
      currentMode: 'normal',
      currentText: '',
    });
  },

  recordCommand(command: Command) {
    const state = get();
    set({
      commandHistory: [...state.commandHistory, command],
      moveCount: state.moveCount + 1,
    });
  },

  setMode(mode: VimMode) {
    set({ currentMode: mode });
  },

  setCurrentText(text: string) {
    set({ currentText: text });
  },

  viewHint() {
    set({ hintsViewed: get().hintsViewed + 1 });
  },

  completeLevel() {
    set({ isComplete: true });
  },

  resetLevel() {
    const levelId = get().currentLevelId;
    if (levelId) {
      get().startLevel(levelId);
    }
  },
}));
