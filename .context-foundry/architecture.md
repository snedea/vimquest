# VimQuest - Technical Architecture Document

**Date:** 2025-10-18
**Agent:** Architect
**Version:** 1.0
**Status:** Ready for Implementation

---

## Table of Contents

1. [System Architecture Overview](#1-system-architecture-overview)
2. [Complete File Structure](#2-complete-file-structure)
3. [Module Specifications](#3-module-specifications)
4. [Data Models](#4-data-models)
5. [Level Definition Format](#5-level-definition-format)
6. [Component Hierarchy](#6-component-hierarchy)
7. [State Management Design](#7-state-management-design)
8. [Testing Plan](#8-testing-plan)
9. [Development Setup](#9-development-setup)
10. [Implementation Plan](#10-implementation-plan)

---

## 1. System Architecture Overview

### 1.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        VimQuest Application                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐      ┌──────────────┐      ┌──────────────┐  │
│  │              │      │              │      │              │  │
│  │ React UI     │◄────►│   Zustand    │◄────►│ LocalStorage │  │
│  │ Components   │      │   Stores     │      │  Persistence │  │
│  │              │      │              │      │              │  │
│  └──────┬───────┘      └──────┬───────┘      └──────────────┘  │
│         │                     │                                 │
│         │                     │                                 │
│         ▼                     ▼                                 │
│  ┌──────────────────────────────────────┐                      │
│  │                                       │                      │
│  │      CodeMirror 6 Editor              │                      │
│  │      + VIM Extension                  │                      │
│  │                                       │                      │
│  ├───────────────────────────────────────┤                      │
│  │                                       │                      │
│  │  • Command Tracking Extension         │                      │
│  │  • Mode State Extension               │                      │
│  │  • Validation Listener Extension      │                      │
│  │  • Cursor Position Tracker            │                      │
│  │                                       │                      │
│  └───────────────┬───────────────────────┘                      │
│                  │                                              │
│                  ▼                                              │
│  ┌──────────────────────────────────────┐                      │
│  │                                       │                      │
│  │      Game Logic Layer                 │                      │
│  │                                       │                      │
│  │  • Level Validator                    │                      │
│  │  • Command Parser                     │                      │
│  │  • Star Calculator                    │                      │
│  │  • Achievement Checker                │                      │
│  │                                       │                      │
│  └───────────────────────────────────────┘                      │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### 1.2 Data Flow Architecture

```
User Keystroke
      │
      ▼
┌─────────────────┐
│ CodeMirror VIM  │ ──► Mode Change Event ──► Update UI Mode Indicator
│   Extension     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Command Tracker │ ──► Parse Command ──► Add to Command History
│   Extension     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Document Change │ ──► Debounced Validation ──► Check Goal State
│    Listener     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Level Validator │ ──► Calculate Stars ──► Trigger Completion
│                 │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Zustand Store  │ ──► Update Progress ──► Sync to LocalStorage
│   (gameStore)   │      Check Achievements    Show Celebration
└─────────────────┘
```

### 1.3 Module Integration Points

**CodeMirror ↔ React:**
- React component wraps CodeMirror editor
- State changes propagate via callbacks
- Mode changes update React state for UI indicators
- Command history stored in Zustand

**React ↔ Zustand:**
- Components use selectors for specific state slices
- Actions dispatched to update game state
- Minimal re-renders via fine-grained subscriptions

**Zustand ↔ LocalStorage:**
- Persist middleware auto-syncs specific state slices
- Version-controlled schema for migrations
- Graceful degradation if storage unavailable

### 1.4 Technology Stack

**Core:**
- React 18.2.0
- TypeScript 5.0+
- Vite 5.0+

**Editor:**
- CodeMirror 6
- @replit/codemirror-vim 6.0+
- @uiw/react-codemirror 4.21+

**State & UI:**
- Zustand 4.4+
- Tailwind CSS 3.4+
- Framer Motion 10.0+

**Testing:**
- Vitest 1.0+
- Playwright 1.40+
- React Testing Library 14.0+

---

## 2. Complete File Structure

### 2.1 Full Directory Tree

```
vimquest/
├── .context-foundry/              # AI agent workspace
│   ├── scout-report.md
│   └── architecture.md
│
├── .github/
│   └── workflows/
│       ├── test.yml               # CI/CD testing pipeline
│       └── deploy.yml             # Deployment workflow
│
├── public/
│   ├── favicon.ico
│   ├── logo.svg
│   └── sounds/                    # (Post-MVP)
│       ├── keypress.mp3
│       ├── success.mp3
│       └── achievement.mp3
│
├── src/
│   ├── main.tsx                   # Application entry point
│   ├── App.tsx                    # Root component with routing
│   ├── index.css                  # Tailwind imports + global styles
│   │
│   ├── components/
│   │   ├── game/
│   │   │   ├── VimEditor.tsx           # Main CodeMirror wrapper
│   │   │   ├── CommandDisplay.tsx      # Real-time keystroke tracker
│   │   │   ├── ModeIndicator.tsx       # Visual mode badge
│   │   │   ├── ProgressBar.tsx         # Move counter and progress
│   │   │   ├── HintPanel.tsx           # Collapsible hint system
│   │   │   ├── CheatSheet.tsx          # Toggleable command reference
│   │   │   ├── LevelComplete.tsx       # Completion modal with stars
│   │   │   └── GoalDisplay.tsx         # Shows expected output
│   │   │
│   │   ├── levels/
│   │   │   ├── LevelCard.tsx           # Level selection card
│   │   │   ├── LevelGrid.tsx           # Grid layout for level select
│   │   │   ├── StarRating.tsx          # Star display component
│   │   │   ├── LevelBadge.tsx          # Level number badge
│   │   │   └── TierHeader.tsx          # Beginner/Intermediate/Advanced headers
│   │   │
│   │   ├── achievements/
│   │   │   ├── AchievementCard.tsx     # Individual achievement display
│   │   │   ├── AchievementToast.tsx    # Unlock notification
│   │   │   └── AchievementList.tsx     # Achievement gallery
│   │   │
│   │   ├── stats/
│   │   │   ├── StatCard.tsx            # Individual statistic card
│   │   │   ├── ProgressChart.tsx       # Visual progress over time
│   │   │   └── EfficiencyMeter.tsx     # Overall efficiency score
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.tsx              # Reusable button component
│   │   │   ├── Card.tsx                # Card container
│   │   │   ├── Modal.tsx               # Modal dialog
│   │   │   ├── Badge.tsx               # Badge/label component
│   │   │   ├── Tooltip.tsx             # Tooltip wrapper
│   │   │   └── Spinner.tsx             # Loading spinner
│   │   │
│   │   └── layout/
│   │       ├── Header.tsx              # App header with nav
│   │       ├── Footer.tsx              # App footer
│   │       ├── GameLayout.tsx          # Layout for game page
│   │       └── PageLayout.tsx          # Generic page wrapper
│   │
│   ├── pages/
│   │   ├── Home.tsx                    # Landing page
│   │   ├── LevelSelect.tsx             # Level browser
│   │   ├── Game.tsx                    # Main game view
│   │   ├── Progress.tsx                # Statistics dashboard
│   │   ├── Achievements.tsx            # Achievement gallery
│   │   ├── Settings.tsx                # User preferences
│   │   └── NotFound.tsx                # 404 page
│   │
│   ├── stores/
│   │   ├── gameStore.ts                # Main game state (progress, stats)
│   │   ├── levelStore.ts               # Current level session state
│   │   ├── uiStore.ts                  # UI preferences and state
│   │   └── types.ts                    # Store-specific types
│   │
│   ├── lib/
│   │   ├── vim/
│   │   │   ├── commands.ts             # VIM command definitions
│   │   │   ├── parser.ts               # Command parsing logic
│   │   │   ├── tracker.ts              # Command tracking extension
│   │   │   ├── modes.ts                # VIM mode definitions
│   │   │   └── extensions.ts           # CodeMirror extensions
│   │   │
│   │   ├── levels/
│   │   │   ├── definitions/            # Individual level files
│   │   │   │   ├── level-01.ts
│   │   │   │   ├── level-02.ts
│   │   │   │   ├── ...
│   │   │   │   └── level-15.ts
│   │   │   ├── index.ts                # Level registry
│   │   │   ├── factory.ts              # Level creation helpers
│   │   │   ├── loader.ts               # Level loading logic
│   │   │   └── validators/
│   │   │       ├── ExactTextValidator.ts
│   │   │       ├── EfficiencyValidator.ts
│   │   │       ├── CommandSequenceValidator.ts
│   │   │       └── index.ts
│   │   │
│   │   ├── achievements/
│   │   │   ├── definitions.ts          # All achievement configs
│   │   │   ├── checker.ts              # Achievement evaluation logic
│   │   │   └── types.ts                # Achievement types
│   │   │
│   │   ├── scoring/
│   │   │   ├── stars.ts                # Star calculation logic
│   │   │   ├── efficiency.ts           # Efficiency metrics
│   │   │   └── types.ts                # Scoring types
│   │   │
│   │   └── utils/
│   │       ├── storage.ts              # LocalStorage helpers
│   │       ├── debounce.ts             # Debounce utility
│   │       ├── formatters.ts           # Text formatting utils
│   │       └── validation.ts           # Generic validation helpers
│   │
│   ├── types/
│   │   ├── game.ts                     # Core game types
│   │   ├── level.ts                    # Level types
│   │   ├── vim.ts                      # VIM-specific types
│   │   ├── achievement.ts              # Achievement types
│   │   └── index.ts                    # Type exports
│   │
│   ├── hooks/
│   │   ├── useVimMode.ts               # Track current VIM mode
│   │   ├── useCommandHistory.ts        # Access command history
│   │   ├── useLevelProgress.ts         # Track level progress
│   │   ├── useDebounce.ts              # Debounce hook
│   │   └── useLocalStorage.ts          # LocalStorage hook
│   │
│   ├── constants/
│   │   ├── game.ts                     # Game constants
│   │   ├── vim.ts                      # VIM key mappings
│   │   └── theme.ts                    # Theme constants
│   │
│   └── test/
│       ├── setup.ts                    # Test setup and global mocks
│       ├── helpers.ts                  # Test helper functions
│       └── fixtures.ts                 # Test data fixtures
│
├── e2e/
│   ├── game-flow.spec.ts               # Complete game flow tests
│   ├── level-completion.spec.ts        # Level completion tests
│   ├── persistence.spec.ts             # LocalStorage tests
│   └── accessibility.spec.ts           # A11y tests
│
├── .env.example                        # Environment variables template
├── .eslintrc.cjs                       # ESLint configuration
├── .gitignore                          # Git ignore rules
├── .prettierrc                         # Prettier configuration
├── index.html                          # HTML entry point
├── package.json                        # Dependencies and scripts
├── playwright.config.ts                # Playwright configuration
├── postcss.config.js                   # PostCSS for Tailwind
├── README.md                           # Project documentation
├── tailwind.config.js                  # Tailwind configuration
├── tsconfig.json                       # TypeScript configuration
├── tsconfig.node.json                  # TypeScript for Vite config
├── vite.config.ts                      # Vite configuration
└── vitest.config.ts                    # Vitest configuration
```

### 2.2 File Purposes Summary

**Configuration Files:**
- `package.json`: Dependencies, scripts, project metadata
- `vite.config.ts`: Build configuration, dev server, plugins
- `tsconfig.json`: TypeScript compiler options (strict mode)
- `vitest.config.ts`: Unit/integration test configuration
- `playwright.config.ts`: E2E test configuration
- `tailwind.config.js`: Theme, colors, custom utilities
- `.eslintrc.cjs`: Linting rules (strict)
- `.prettierrc`: Code formatting rules

**Entry Points:**
- `index.html`: HTML shell, Vite entry
- `src/main.tsx`: React app bootstrap
- `src/App.tsx`: Routing, global providers

**Core Game Logic:**
- `src/lib/vim/*`: VIM simulation integration
- `src/lib/levels/*`: Level definitions and validation
- `src/lib/achievements/*`: Achievement system
- `src/lib/scoring/*`: Star and efficiency calculation

**State Management:**
- `src/stores/gameStore.ts`: User progress, achievements, stats
- `src/stores/levelStore.ts`: Current level session
- `src/stores/uiStore.ts`: UI state, preferences

**UI Components:**
- `src/components/game/*`: Game-specific UI
- `src/components/levels/*`: Level selection UI
- `src/components/ui/*`: Reusable UI primitives
- `src/pages/*`: Route-level components

---

## 3. Module Specifications

### 3.1 VimGameEngine Module

**Location:** `src/lib/vim/`

**Responsibilities:**
- Integrate CodeMirror 6 with VIM extension
- Track user commands and keystrokes
- Provide real-time mode information
- Expose editor state for validation

**Key Files:**

#### `src/lib/vim/extensions.ts`

```typescript
import { Extension } from '@codemirror/state';
import { vim } from '@replit/codemirror-vim';
import { commandTrackerExtension } from './tracker';
import { modeStateExtension } from './modes';

/**
 * Creates the complete VIM extension bundle for a level
 */
export function createVimExtensions(
  onCommandExecuted: (cmd: Command) => void,
  onModeChanged: (mode: VimMode) => void
): Extension[] {
  return [
    vim(),
    commandTrackerExtension(onCommandExecuted),
    modeStateExtension(onModeChanged),
  ];
}
```

#### `src/lib/vim/tracker.ts`

```typescript
import { StateField, StateEffect, Extension } from '@codemirror/state';
import { EditorView } from '@codemirror/view';
import { Command, Position } from '@/types/vim';

// Effect for adding commands to history
const addCommand = StateEffect.define<Command>();

/**
 * StateField to track command history
 */
export const commandHistoryField = StateField.define<Command[]>({
  create() {
    return [];
  },

  update(commands, transaction) {
    for (const effect of transaction.effects) {
      if (effect.is(addCommand)) {
        commands = [...commands, effect.value];
      }
    }
    return commands;
  },
});

/**
 * Extension that tracks VIM commands
 */
export function commandTrackerExtension(
  onCommand: (cmd: Command) => void
): Extension {
  return EditorView.updateListener.of((update) => {
    if (!update.docChanged && !update.selectionSet) return;

    const command = parseUpdateAsCommand(update);
    if (command) {
      // Dispatch effect to add to history
      update.view.dispatch({
        effects: addCommand.of(command),
      });

      // Call external handler
      onCommand(command);
    }
  });
}

/**
 * Parse an editor update into a Command object
 */
function parseUpdateAsCommand(update: ViewUpdate): Command | null {
  // Implementation details:
  // - Check if document changed or selection moved
  // - Determine command type (motion, operation, insert, etc.)
  // - Extract affected text and positions
  // - Return Command object or null if not trackable

  // This is complex and will need extensive testing
  // against different VIM operations
}
```

#### `src/lib/vim/modes.ts`

```typescript
import { StateField, Extension } from '@codemirror/state';
import { EditorView } from '@codemirror/view';
import { VimMode } from '@/types/vim';

/**
 * StateField to track current VIM mode
 */
export const vimModeField = StateField.define<VimMode>({
  create() {
    return 'normal';
  },

  update(mode, transaction) {
    // Extract mode from VIM extension state
    // This requires accessing the internal VIM state
    // from @replit/codemirror-vim
    const newMode = extractVimMode(transaction.state);
    return newMode;
  },
});

/**
 * Extension that notifies on mode changes
 */
export function modeStateExtension(
  onModeChange: (mode: VimMode) => void
): Extension {
  let previousMode: VimMode = 'normal';

  return EditorView.updateListener.of((update) => {
    const currentMode = update.state.field(vimModeField);

    if (currentMode !== previousMode) {
      onModeChange(currentMode);
      previousMode = currentMode;
    }
  });
}
```

**API Interface:**

```typescript
interface VimGameEngine {
  // Initialize editor with level content
  createEditor(
    container: HTMLElement,
    initialText: string,
    options: EditorOptions
  ): EditorView;

  // Get current command history
  getCommandHistory(): Command[];

  // Get current mode
  getCurrentMode(): VimMode;

  // Get editor text content
  getDocumentText(): string;

  // Reset editor state
  reset(newText: string): void;

  // Destroy editor instance
  destroy(): void;
}
```

---

### 3.2 LevelManager Module

**Location:** `src/lib/levels/`

**Responsibilities:**
- Load level definitions
- Validate level completion
- Calculate stars based on efficiency
- Manage level progression

**Key Files:**

#### `src/lib/levels/index.ts`

```typescript
import { Level } from '@/types/level';
import * as level01 from './definitions/level-01';
import * as level02 from './definitions/level-02';
// ... import all levels

/**
 * Central registry of all levels
 */
const LEVELS: Record<number, Level> = {
  1: level01.default,
  2: level02.default,
  // ... all levels
};

/**
 * Get level by ID
 */
export function getLevelById(id: number): Level | null {
  return LEVELS[id] || null;
}

/**
 * Get all levels for a tier
 */
export function getLevelsByTier(tier: LevelTier): Level[] {
  return Object.values(LEVELS).filter(level => level.tier === tier);
}

/**
 * Get next level ID
 */
export function getNextLevelId(currentId: number): number | null {
  const nextId = currentId + 1;
  return LEVELS[nextId] ? nextId : null;
}

/**
 * Check if level is unlocked based on progress
 */
export function isLevelUnlocked(
  levelId: number,
  completedLevels: number[]
): boolean {
  const level = LEVELS[levelId];
  if (!level) return false;

  // Level 1 always unlocked
  if (levelId === 1) return true;

  // Check prerequisites
  if (level.prerequisites) {
    return level.prerequisites.every(prereq =>
      completedLevels.includes(prereq)
    );
  }

  // Default: previous level must be completed
  return completedLevels.includes(levelId - 1);
}
```

#### `src/lib/levels/validators/ExactTextValidator.ts`

```typescript
import { LevelValidator, ValidationResult } from '@/types/level';
import { EditorState } from '@codemirror/state';
import { Command } from '@/types/vim';
import { calculateStars } from '@/lib/scoring/stars';

/**
 * Validates that final text exactly matches goal text
 */
export class ExactTextValidator implements LevelValidator {
  constructor(
    private goalText: string,
    private optimalMoves: number
  ) {}

  validate(
    initialState: EditorState,
    finalState: EditorState,
    commandHistory: Command[]
  ): ValidationResult {
    const finalText = finalState.doc.toString();
    const passed = finalText === this.goalText;

    if (!passed) {
      return {
        passed: false,
        stars: 0,
        feedback: 'The text does not match the goal. Keep trying!',
        issues: this.findDifferences(finalText, this.goalText),
      };
    }

    const moveCount = commandHistory.length;
    const stars = calculateStars(moveCount, this.optimalMoves);

    return {
      passed: true,
      stars,
      feedback: this.getFeedback(stars, moveCount, this.optimalMoves),
    };
  }

  private findDifferences(actual: string, expected: string): string[] {
    const issues: string[] = [];

    if (actual.length !== expected.length) {
      issues.push(`Length mismatch: got ${actual.length} chars, expected ${expected.length}`);
    }

    // Find first differing character
    for (let i = 0; i < Math.min(actual.length, expected.length); i++) {
      if (actual[i] !== expected[i]) {
        issues.push(`First difference at position ${i}: got '${actual[i]}', expected '${expected[i]}'`);
        break;
      }
    }

    return issues;
  }

  private getFeedback(stars: number, moves: number, optimal: number): string {
    if (stars === 3) {
      return `Perfect! You completed it in ${moves} moves (optimal: ${optimal})`;
    } else if (stars === 2) {
      return `Good job! You completed it in ${moves} moves. Optimal is ${optimal}.`;
    } else {
      return `Completed in ${moves} moves. Try to do it more efficiently (optimal: ${optimal})`;
    }
  }
}
```

---

### 3.3 StateManager Module

**Location:** `src/stores/`

**Responsibilities:**
- Manage application state with Zustand
- Persist progress to localStorage
- Track achievements
- Handle statistics

#### `src/stores/gameStore.ts`

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GameStore, LevelScore } from './types';
import { checkAchievements } from '@/lib/achievements/checker';

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      // State
      progress: {
        currentLevel: 1,
        completedLevels: [],
        levelScores: {},
        unlockedAchievements: [],
      },

      statistics: {
        totalPlayTime: 0,
        totalMoves: 0,
        totalLevelsCompleted: 0,
        totalStarsEarned: 0,
        averageStarsPerLevel: 0,
        efficiencyRating: 0,
        firstPlayedAt: Date.now(),
        lastPlayedAt: Date.now(),
      },

      preferences: {
        showHints: true,
        showCheatSheet: false,
        theme: 'dark',
        soundEnabled: false,
        animationsEnabled: true,
      },

      // Actions
      completeLevel(levelId, stars, moves, timeSeconds) {
        const state = get();

        // Update level score
        const newScore: LevelScore = {
          stars,
          moves,
          timeSeconds,
          completedAt: Date.now(),
          attempts: (state.progress.levelScores[levelId]?.attempts || 0) + 1,
        };

        // Update completed levels
        const completedLevels = state.progress.completedLevels.includes(levelId)
          ? state.progress.completedLevels
          : [...state.progress.completedLevels, levelId];

        // Update statistics
        const totalStarsEarned = state.statistics.totalStarsEarned +
          (stars - (state.progress.levelScores[levelId]?.stars || 0));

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
            lastPlayedAt: Date.now(),
          },
        });

        // Check for new achievements
        const newAchievements = checkAchievements({
          type: 'level-complete',
          levelId,
          stars,
          state: get(),
        });

        if (newAchievements.length > 0) {
          get().unlockAchievements(newAchievements);
        }
      },

      unlockAchievements(achievementIds) {
        const state = get();
        const newUnlocked = achievementIds.filter(
          id => !state.progress.unlockedAchievements.includes(id)
        );

        if (newUnlocked.length > 0) {
          set({
            progress: {
              ...state.progress,
              unlockedAchievements: [
                ...state.progress.unlockedAchievements,
                ...newUnlocked,
              ],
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
        if (confirm('Are you sure you want to reset all progress?')) {
          set({
            progress: {
              currentLevel: 1,
              completedLevels: [],
              levelScores: {},
              unlockedAchievements: [],
            },
            statistics: {
              totalPlayTime: 0,
              totalMoves: 0,
              totalLevelsCompleted: 0,
              totalStarsEarned: 0,
              averageStarsPerLevel: 0,
              efficiencyRating: 0,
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
```

#### `src/stores/levelStore.ts`

```typescript
import { create } from 'zustand';
import { LevelStore } from './types';
import { Command } from '@/types/vim';

export const useLevelStore = create<LevelStore>((set, get) => ({
  // State
  currentLevelId: null,
  sessionStartTime: null,
  moveCount: 0,
  commandHistory: [],
  hintsViewed: 0,
  isComplete: false,

  // Actions
  startLevel(levelId) {
    set({
      currentLevelId: levelId,
      sessionStartTime: Date.now(),
      moveCount: 0,
      commandHistory: [],
      hintsViewed: 0,
      isComplete: false,
    });
  },

  recordCommand(command: Command) {
    const state = get();
    set({
      commandHistory: [...state.commandHistory, command],
      moveCount: state.moveCount + 1,
    });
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
```

---

### 3.4 Component Specifications

#### `src/components/game/VimEditor.tsx`

**Purpose:** Main editor component integrating CodeMirror with VIM

**Props:**
```typescript
interface VimEditorProps {
  initialText: string;
  readOnly?: boolean;
  onCommandExecuted?: (cmd: Command) => void;
  onModeChange?: (mode: VimMode) => void;
  onDocumentChange?: (text: string) => void;
  className?: string;
}
```

**Behavior:**
- Initializes CodeMirror with VIM extension
- Tracks commands and mode changes
- Emits events to parent components
- Handles editor lifecycle (mount/unmount)

**Example Implementation Structure:**
```typescript
export function VimEditor({
  initialText,
  readOnly = false,
  onCommandExecuted,
  onModeChange,
  onDocumentChange,
  className,
}: VimEditorProps) {
  const editorRef = useRef<EditorView | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create extensions
    const extensions = [
      ...createVimExtensions(
        cmd => onCommandExecuted?.(cmd),
        mode => onModeChange?.(mode)
      ),
      EditorView.editable.of(!readOnly),
      EditorView.updateListener.of(update => {
        if (update.docChanged) {
          onDocumentChange?.(update.state.doc.toString());
        }
      }),
      // Theme, line numbers, etc.
    ];

    // Create editor
    const state = EditorState.create({
      doc: initialText,
      extensions,
    });

    const view = new EditorView({
      state,
      parent: containerRef.current,
    });

    editorRef.current = view;

    return () => {
      view.destroy();
    };
  }, []);

  return <div ref={containerRef} className={className} />;
}
```

#### `src/components/game/LevelComplete.tsx`

**Purpose:** Modal shown when level is completed

**Props:**
```typescript
interface LevelCompleteProps {
  isOpen: boolean;
  stars: 1 | 2 | 3;
  moves: number;
  optimalMoves: number;
  timeSeconds: number;
  onNext: () => void;
  onRetry: () => void;
  onLevelSelect: () => void;
}
```

**Behavior:**
- Shows star rating with animation
- Displays completion statistics
- Shows confetti for 3-star completion
- Provides navigation options

---

## 4. Data Models

### 4.1 Core Type Definitions

#### `src/types/vim.ts`

```typescript
/**
 * VIM mode types
 */
export type VimMode =
  | 'normal'
  | 'insert'
  | 'visual'
  | 'visual-line'
  | 'visual-block'
  | 'command';

/**
 * Cursor position
 */
export interface Position {
  line: number;
  column: number;
}

/**
 * Command type classification
 */
export type CommandType =
  | 'motion'       // h, j, k, l, w, b, e, etc.
  | 'operation'    // d, y, c, etc.
  | 'text-object'  // iw, aw, i", a{, etc.
  | 'mode-change'  // i, a, v, etc.
  | 'insert'       // Actual text insertion
  | 'undo-redo';   // u, Ctrl+r

/**
 * Individual VIM command
 */
export interface Command {
  type: CommandType;
  keys: string;              // Raw keystroke sequence
  timestamp: number;         // When executed
  startPosition: Position;   // Cursor before command
  endPosition: Position;     // Cursor after command
  affectedText?: string;     // Text affected by operation
  mode: VimMode;             // Mode when executed
}

/**
 * VIM command pattern for validation
 */
export interface CommandPattern {
  operator?: string;   // d, y, c, etc.
  motion?: string;     // w, b, e, $, etc.
  count?: number;      // Multiplier
  textObject?: string; // iw, aw, i", etc.
}
```

#### `src/types/level.ts`

```typescript
import { EditorState } from '@codemirror/state';
import { Command, VimMode } from './vim';

/**
 * Level difficulty tier
 */
export type LevelTier = 'beginner' | 'intermediate' | 'advanced' | 'master';

/**
 * Level validation result
 */
export interface ValidationResult {
  passed: boolean;
  stars: 0 | 1 | 2 | 3;
  feedback: string;
  issues?: string[];
}

/**
 * Level validator interface
 */
export interface LevelValidator {
  validate(
    initialState: EditorState,
    finalState: EditorState,
    commandHistory: Command[]
  ): ValidationResult;
}

/**
 * Complete level definition
 */
export interface Level {
  id: number;
  tier: LevelTier;
  title: string;
  description: string;

  // Editor content
  initialText: string;
  goalText: string;

  // Cursor positioning
  cursorStart: Position;

  // VIM configuration
  allowedModes: VimMode[];

  // Guidance
  hints: string[];
  tutorial?: string;  // Initial tutorial text

  // Scoring
  optimalMoves: number;

  // Validation
  validator: LevelValidator;

  // Progression
  prerequisites?: number[];  // Level IDs that must be completed

  // Metadata
  tags?: string[];  // e.g., ['motions', 'delete', 'word-objects']
}

/**
 * Level completion score
 */
export interface LevelScore {
  stars: 1 | 2 | 3;
  moves: number;
  timeSeconds: number;
  completedAt: number;  // timestamp
  attempts: number;
}
```

#### `src/types/game.ts`

```typescript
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
  totalPlayTime: number;        // milliseconds
  totalMoves: number;
  totalLevelsCompleted: number;
  totalStarsEarned: number;
  averageStarsPerLevel: number;
  efficiencyRating: number;     // 0-100
  firstPlayedAt: number;        // timestamp
  lastPlayedAt: number;         // timestamp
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
```

#### `src/types/achievement.ts`

```typescript
/**
 * Achievement category
 */
export type AchievementCategory =
  | 'progression'  // Complete X levels
  | 'efficiency'   // Achieve X stars
  | 'mastery'      // Perfect specific levels
  | 'exploration'; // Try different commands

/**
 * Achievement rarity
 */
export type AchievementRarity = 'common' | 'rare' | 'epic' | 'legendary';

/**
 * Achievement condition types
 */
export type AchievementCondition =
  | { type: 'levels-completed'; count: number }
  | { type: 'stars-earned'; count: number }
  | { type: 'perfect-level'; levelId: number }
  | { type: 'efficient-master'; averageStars: number }
  | { type: 'command-usage'; command: string; count: number }
  | { type: 'speed-demon'; levelId: number; maxSeconds: number }
  | { type: 'no-hints'; levelRange: [number, number] };

/**
 * Achievement definition
 */
export interface Achievement {
  id: string;
  category: AchievementCategory;
  title: string;
  description: string;
  icon: string;  // Icon name from lucide-react

  condition: AchievementCondition;

  points: number;
  rarity: AchievementRarity;
  hidden: boolean;  // Don't show until unlocked

  unlockedAt?: number;  // timestamp when unlocked
}

/**
 * Achievement unlock event
 */
export interface AchievementEvent {
  type: 'level-complete' | 'stars-earned' | 'command-used';
  levelId?: number;
  stars?: number;
  command?: string;
  state: any;  // Current game state
}
```

### 4.2 LocalStorage Schema

**Storage Key:** `vimquest-storage`

**Schema Version:** 1

**Structure:**
```typescript
{
  state: {
    progress: {
      currentLevel: 1,
      completedLevels: [1, 2, 3],
      levelScores: {
        "1": {
          stars: 3,
          moves: 5,
          timeSeconds: 45,
          completedAt: 1697654321000,
          attempts: 2
        },
        "2": {
          stars: 2,
          moves: 12,
          timeSeconds: 120,
          completedAt: 1697654400000,
          attempts: 1
        }
      },
      unlockedAchievements: ["first-steps", "efficiency-novice"]
    },
    statistics: {
      totalPlayTime: 3600000,
      totalMoves: 450,
      totalLevelsCompleted: 3,
      totalStarsEarned: 8,
      averageStarsPerLevel: 2.67,
      efficiencyRating: 75,
      firstPlayedAt: 1697650000000,
      lastPlayedAt: 1697654400000
    },
    preferences: {
      showHints: true,
      showCheatSheet: false,
      theme: "dark",
      soundEnabled: false,
      animationsEnabled: true
    }
  },
  version: 1
}
```

**Migration Strategy:**
```typescript
// src/lib/utils/storage.ts

const CURRENT_VERSION = 1;

export function migrateStorage(stored: any): PersistedGameState {
  const version = stored.version || 0;

  if (version === CURRENT_VERSION) {
    return stored;
  }

  // Future migrations
  // if (version === 0) {
  //   return migrateV0toV1(stored);
  // }

  return stored;
}
```

---

## 5. Level Definition Format

### 5.1 Level Schema

**File Location:** `src/lib/levels/definitions/level-{XX}.ts`

**Template:**

```typescript
import { Level } from '@/types/level';
import { ExactTextValidator } from '../validators/ExactTextValidator';

const level: Level = {
  id: 1,
  tier: 'beginner',
  title: 'Level Title',
  description: 'Brief description of what to learn',

  initialText: `Initial text content
that appears in editor`,

  goalText: `Expected final
text content`,

  cursorStart: { line: 0, column: 0 },

  allowedModes: ['normal', 'insert'],

  hints: [
    'Hint 1: Basic guidance',
    'Hint 2: More specific help',
    'Hint 3: Almost the solution',
  ],

  tutorial: 'Optional tutorial text shown before level starts',

  optimalMoves: 5,

  validator: new ExactTextValidator(
    goalText,
    optimalMoves
  ),

  tags: ['motions', 'navigation'],
};

export default level;
```

### 5.2 Example Level Definitions

#### Level 1: Basic Navigation (h/j/k/l)

**File:** `src/lib/levels/definitions/level-01.ts`

```typescript
import { Level } from '@/types/level';
import { ExactTextValidator } from '../validators/ExactTextValidator';

const initialText = `Move to the X below:


    X


Use h, j, k, l keys to move`;

const goalText = initialText;  // Goal is just to reach the X

const level: Level = {
  id: 1,
  tier: 'beginner',
  title: 'Welcome to VIM',
  description: 'Learn the basic movement keys: h (left), j (down), k (up), l (right)',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 0 },
  allowedModes: ['normal'],

  hints: [
    'Use h to move left, j to move down, k to move up, and l to move right',
    'Try pressing j to move down three times',
    'Then press l to move right four times',
  ],

  tutorial: `Welcome to VimQuest!

In VIM, you navigate using the keys h, j, k, l:
  h = left ←
  j = down ↓
  k = up ↑
  l = right →

Your goal: Move the cursor to the X character.

Press any key to begin!`,

  optimalMoves: 7,  // 3 down + 4 right

  validator: new ExactTextValidator(goalText, 7),

  tags: ['motions', 'navigation', 'tutorial'],
};

export default level;
```

#### Level 2: Word Motions

**File:** `src/lib/levels/definitions/level-02.ts`

```typescript
import { Level } from '@/types/level';
import { ExactTextValidator } from '../validators/ExactTextValidator';

const initialText = `the quick brown fox jumps over the lazy dog`;
const goalText = initialText;

const level: Level = {
  id: 2,
  tier: 'beginner',
  title: 'Word-wise Movement',
  description: 'Learn to move by words: w (next word), b (back word), e (end of word)',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 0 },  // Start at 't' in 'the'
  allowedModes: ['normal'],

  hints: [
    'w moves to the start of the next word',
    'b moves back to the start of the previous word',
    'e moves to the end of the current word',
    'Try using w to jump between words quickly',
  ],

  tutorial: `Word motions are much faster than h/j/k/l!

  w = move to start of next word
  b = move back to start of previous word
  e = move to end of current word

Your goal: Move to the word "dog" at the end.
Try to do it efficiently!`,

  optimalMoves: 8,  // Using w to jump to each word

  validator: new ExactTextValidator(goalText, 8),

  tags: ['motions', 'words'],
};

export default level;
```

#### Level 6: Delete Operations

**File:** `src/lib/levels/definitions/level-06.ts`

```typescript
import { Level } from '@/types/level';
import { ExactTextValidator } from '../validators/ExactTextValidator';

const initialText = `Delete this word from this sentence.`;
const goalText = `Delete from this sentence.`;

const level: Level = {
  id: 6,
  tier: 'intermediate',
  title: 'Delete Operations',
  description: 'Learn to delete text with d + motion combinations',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 7 },  // At start of "this"
  allowedModes: ['normal'],

  hints: [
    'd + motion deletes text. For example: dw deletes a word',
    'Position cursor at "this" and use dw to delete it',
    'Then use dw again to delete "word" ',
    'You can also use d2w to delete two words at once!',
  ],

  tutorial: `The delete operator 'd' must be combined with a motion:

  dw = delete word (from cursor to start of next word)
  db = delete back a word
  d$ = delete to end of line
  dd = delete entire line

Combine with counts: d3w deletes three words

Your goal: Remove "this word " from the sentence.`,

  optimalMoves: 4,  // Move to position, d2w to delete two words

  validator: new ExactTextValidator(goalText, 4),

  tags: ['operations', 'delete', 'motions'],
};

export default level;
```

#### Level 11: Text Objects (Inner/Around Word)

**File:** `src/lib/levels/definitions/level-11.ts`

```typescript
import { Level } from '@/types/level';
import { ExactTextValidator } from '../validators/ExactTextValidator';

const initialText = `The "quoted text" should be changed.`;
const goalText = `The "new text" should be changed.`;

const level: Level = {
  id: 11,
  tier: 'advanced',
  title: 'Text Objects: Inner Word',
  description: 'Learn text objects like iw (inner word) and aw (around word)',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 5 },  // Inside "quoted"
  allowedModes: ['normal', 'insert'],

  hints: [
    'Text objects allow you to operate on structured text',
    'iw means "inner word" - the word under the cursor',
    'aw means "around word" - the word plus surrounding space',
    'Try: ciw (change inner word) to replace "quoted text"',
  ],

  tutorial: `Text objects are powerful!

Inner text objects (i):
  iw = inner word
  i" = inside quotes
  i( = inside parentheses

Around text objects (a):
  aw = word + space
  a" = quotes + content

Combine with operators:
  ciw = change inner word
  diw = delete inner word
  yiw = yank (copy) inner word

Your goal: Change "quoted text" to "new text"`,

  optimalMoves: 8,  // ciw, type "new", Esc, w, ciw, type "text", Esc

  validator: new ExactTextValidator(goalText, 8),

  tags: ['text-objects', 'change', 'efficiency'],
};

export default level;
```

#### Level 15: Efficiency Challenge

**File:** `src/lib/levels/definitions/level-15.ts`

```typescript
import { Level } from '@/types/level';
import { ExactTextValidator } from '../validators/ExactTextValidator';

const initialText = `function oldName(param) {
  const oldName = param;
  return oldName.value;
}`;

const goalText = `function newName(param) {
  const newName = param;
  return newName.value;
}`;

const level: Level = {
  id: 15,
  tier: 'advanced',
  title: 'Master Challenge: Refactoring',
  description: 'Combine all skills to refactor code efficiently',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 0 },
  allowedModes: ['normal', 'insert', 'visual'],

  hints: [
    'You need to rename "oldName" to "newName" in three places',
    'Use search to find occurrences: /oldName',
    'Use ciw to change each word efficiently',
    'Or use visual mode and :s/oldName/newName/g for substitute',
    'The optimal solution uses search + change + repeat!',
  ],

  tutorial: `This is your first real-world challenge!

You need to refactor this code by renaming a variable.
Use a combination of:
  - Search (/) to find all occurrences
  - Text objects (ciw) to change words
  - The dot command (.) to repeat changes
  - Or use substitute (:s/old/new/g)

Show off everything you've learned!`,

  optimalMoves: 12,  // /oldName, n, ciw, newName, Esc, n, ., n, .

  validator: new ExactTextValidator(goalText, 12),

  tags: ['challenge', 'refactoring', 'search', 'change', 'repeat'],
};

export default level;
```

### 5.3 Validation Logic

**Star Calculation Algorithm:**

```typescript
// src/lib/scoring/stars.ts

/**
 * Calculate stars based on move efficiency
 *
 * 3 stars: optimal or very close (within 10%)
 * 2 stars: reasonable (within 50%)
 * 1 star: completed but inefficient (>50% over optimal)
 */
export function calculateStars(
  actualMoves: number,
  optimalMoves: number
): 1 | 2 | 3 {
  const efficiency = actualMoves / optimalMoves;

  if (efficiency <= 1.1) {
    return 3;  // Within 10% of optimal
  } else if (efficiency <= 1.5) {
    return 2;  // Within 50% of optimal
  } else {
    return 1;  // Completed but inefficient
  }
}

/**
 * Calculate efficiency rating (0-100)
 */
export function calculateEfficiency(
  actualMoves: number,
  optimalMoves: number
): number {
  const efficiency = Math.min(1, optimalMoves / actualMoves);
  return Math.round(efficiency * 100);
}
```

---

## 6. Component Hierarchy

### 6.1 Component Tree

```
App
├── Router
│   ├── Home
│   │   ├── PageLayout
│   │   │   ├── Header
│   │   │   ├── HeroSection
│   │   │   ├── FeatureGrid
│   │   │   └── Footer
│   │
│   ├── LevelSelect
│   │   ├── PageLayout
│   │   │   ├── Header
│   │   │   ├── ProgressSummary
│   │   │   ├── TierHeader (Beginner)
│   │   │   ├── LevelGrid
│   │   │   │   ├── LevelCard (×5)
│   │   │   ├── TierHeader (Intermediate)
│   │   │   ├── LevelGrid
│   │   │   │   ├── LevelCard (×5)
│   │   │   ├── TierHeader (Advanced)
│   │   │   ├── LevelGrid
│   │   │   │   ├── LevelCard (×5)
│   │   │   └── Footer
│   │
│   ├── Game
│   │   ├── GameLayout
│   │   │   ├── Header
│   │   │   │   ├── LevelBadge
│   │   │   │   ├── ProgressBar
│   │   │   │   └── SettingsButton
│   │   │   ├── EditorSection
│   │   │   │   ├── GoalDisplay
│   │   │   │   ├── VimEditor
│   │   │   │   ├── ModeIndicator
│   │   │   │   └── CommandDisplay
│   │   │   ├── Sidebar
│   │   │   │   ├── HintPanel
│   │   │   │   ├── CheatSheet (conditional)
│   │   │   │   └── ActionButtons
│   │   │   │       ├── ResetButton
│   │   │   │       ├── LevelSelectButton
│   │   │   │       └── HintButton
│   │   │
│   │   └── LevelComplete (Modal)
│   │       ├── Confetti (if 3 stars)
│   │       ├── StarRating
│   │       ├── StatsSummary
│   │       │   ├── MovesDisplay
│   │       │   ├── TimeDisplay
│   │       │   └── EfficiencyDisplay
│   │       ├── FeedbackText
│   │       └── ActionButtons
│   │           ├── NextLevelButton
│   │           ├── RetryButton
│   │           └── LevelSelectButton
│   │
│   ├── Progress
│   │   ├── PageLayout
│   │   │   ├── Header
│   │   │   ├── StatCard (Total Stars)
│   │   │   ├── StatCard (Levels Completed)
│   │   │   ├── StatCard (Efficiency Rating)
│   │   │   ├── ProgressChart
│   │   │   ├── LevelHistory
│   │   │   │   └── LevelScoreCard (×N)
│   │   │   └── Footer
│   │
│   ├── Achievements
│   │   ├── PageLayout
│   │   │   ├── Header
│   │   │   ├── AchievementStats
│   │   │   ├── AchievementList
│   │   │   │   └── AchievementCard (×N)
│   │   │   └── Footer
│   │   │
│   │   └── AchievementToast (global)
│   │
│   └── Settings
│       ├── PageLayout
│       │   ├── Header
│       │   ├── PreferencesForm
│       │   │   ├── ThemeToggle
│       │   │   ├── HintToggle
│       │   │   ├── CheatSheetToggle
│       │   │   ├── SoundToggle
│       │   │   └── AnimationToggle
│       │   ├── DataManagement
│       │   │   ├── ExportButton
│       │   │   ├── ImportButton
│       │   │   └── ResetButton
│       │   └── Footer
```

### 6.2 Component Responsibility Matrix

| Component | Responsibility | State Access | Side Effects |
|-----------|----------------|--------------|--------------|
| `VimEditor` | Render CodeMirror, track commands | None (controlled) | Command events |
| `LevelComplete` | Show completion modal | levelStore, gameStore | Complete level |
| `LevelCard` | Display level in grid | gameStore (read) | Navigate to level |
| `ModeIndicator` | Show current VIM mode | levelStore (read) | None |
| `CommandDisplay` | Show last N commands | levelStore (read) | None |
| `HintPanel` | Display hints | levelStore (read/write) | Track hints viewed |
| `CheatSheet` | Reference guide | uiStore (read) | None |
| `ProgressBar` | Show level progress | levelStore (read) | None |
| `StarRating` | Display stars | None (prop) | None |
| `AchievementToast` | Notification popup | gameStore (read) | Auto-dismiss |

---

## 7. State Management Design

### 7.1 Store Architecture

**Three Separate Stores:**

1. **gameStore** (Persisted)
   - User progress and achievements
   - Statistics and scores
   - Preferences
   - Synced to localStorage

2. **levelStore** (Session-only)
   - Current level state
   - Command history
   - Move counter
   - Not persisted (reset each level)

3. **uiStore** (Session-only)
   - Modal visibility
   - Sidebar collapse state
   - Toast notifications
   - Not persisted

### 7.2 State Update Flow

```
User Action (e.g., complete level)
      │
      ▼
Component Handler
      │
      ▼
Store Action (gameStore.completeLevel)
      │
      ├──► Update progress
      ├──► Update statistics
      ├──► Check achievements
      │       │
      │       └──► Unlock achievements (if any)
      │                │
      │                └──► Show toast notification
      │
      └──► Persist to localStorage (automatic via middleware)
      │
      ▼
Components Re-render (via selectors)
```

### 7.3 Zustand Selectors Best Practices

```typescript
// ❌ BAD: Re-renders on any gameStore change
function MyComponent() {
  const store = useGameStore();
  return <div>{store.progress.currentLevel}</div>;
}

// ✅ GOOD: Only re-renders when currentLevel changes
function MyComponent() {
  const currentLevel = useGameStore(state => state.progress.currentLevel);
  return <div>{currentLevel}</div>;
}

// ✅ GOOD: Combine related data in one selector
function MyComponent() {
  const levelData = useGameStore(state => ({
    currentLevel: state.progress.currentLevel,
    completed: state.progress.completedLevels,
    scores: state.progress.levelScores,
  }));
  return <div>...</div>;
}
```

### 7.4 Persistence Strategy

**What to Persist:**
- User progress (completed levels, scores)
- Achievements
- Statistics
- Preferences

**What NOT to Persist:**
- Current level session data (reset each level)
- UI state (modals, sidebars)
- Command history (session-only)

**Storage Quota Handling:**

```typescript
// src/lib/utils/storage.ts

export function safelyPersist(key: string, data: any): boolean {
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(key, serialized);
    return true;
  } catch (e) {
    if (e instanceof DOMException && e.name === 'QuotaExceededError') {
      console.error('LocalStorage quota exceeded');
      // Handle gracefully: offer export, clear old data, etc.
      return false;
    }
    throw e;
  }
}
```

---

## 8. Testing Plan

### 8.1 Testing Pyramid

```
        ┌──────────────┐
        │     E2E      │  ← 10% (Critical user flows)
        │   Playwright │
        ├──────────────┤
        │ Integration  │  ← 30% (Component + Store)
        │     Vitest   │
        ├──────────────┤
        │     Unit     │  ← 60% (Pure functions, validation)
        │    Vitest    │
        └──────────────┘
```

### 8.2 Unit Test Coverage

**High Priority (>90% coverage):**
- `src/lib/vim/parser.ts` - Command parsing
- `src/lib/scoring/stars.ts` - Star calculation
- `src/lib/levels/validators/*` - Level validation
- `src/lib/achievements/checker.ts` - Achievement logic
- `src/lib/utils/storage.ts` - Storage helpers

**Medium Priority (>70% coverage):**
- `src/stores/*` - Store actions
- `src/lib/levels/index.ts` - Level loading
- `src/hooks/*` - Custom hooks

**Low Priority (>50% coverage):**
- `src/components/ui/*` - UI components
- `src/components/layout/*` - Layout components

### 8.3 Unit Test Examples

**File:** `src/lib/scoring/stars.test.ts`

```typescript
import { describe, it, expect } from 'vitest';
import { calculateStars, calculateEfficiency } from './stars';

describe('calculateStars', () => {
  it('awards 3 stars for optimal solution', () => {
    expect(calculateStars(10, 10)).toBe(3);
  });

  it('awards 3 stars for near-optimal (within 10%)', () => {
    expect(calculateStars(11, 10)).toBe(3);
  });

  it('awards 2 stars for decent solution (within 50%)', () => {
    expect(calculateStars(15, 10)).toBe(2);
  });

  it('awards 1 star for inefficient solution', () => {
    expect(calculateStars(20, 10)).toBe(1);
  });
});

describe('calculateEfficiency', () => {
  it('returns 100 for optimal solution', () => {
    expect(calculateEfficiency(10, 10)).toBe(100);
  });

  it('returns 50 for double the optimal moves', () => {
    expect(calculateEfficiency(20, 10)).toBe(50);
  });

  it('caps at 100 for better than optimal', () => {
    expect(calculateEfficiency(5, 10)).toBe(100);
  });
});
```

**File:** `src/lib/levels/validators/ExactTextValidator.test.ts`

```typescript
import { describe, it, expect } from 'vitest';
import { ExactTextValidator } from './ExactTextValidator';
import { EditorState } from '@codemirror/state';

describe('ExactTextValidator', () => {
  const goalText = 'Hello World';
  const validator = new ExactTextValidator(goalText, 5);

  it('passes validation when text matches exactly', () => {
    const finalState = EditorState.create({ doc: goalText });
    const result = validator.validate(
      EditorState.create({ doc: '' }),
      finalState,
      []
    );

    expect(result.passed).toBe(true);
  });

  it('fails validation when text does not match', () => {
    const finalState = EditorState.create({ doc: 'Hello' });
    const result = validator.validate(
      EditorState.create({ doc: '' }),
      finalState,
      []
    );

    expect(result.passed).toBe(false);
    expect(result.stars).toBe(0);
  });

  it('calculates stars based on move count', () => {
    const finalState = EditorState.create({ doc: goalText });
    const commands = Array(5).fill({});  // 5 commands = optimal

    const result = validator.validate(
      EditorState.create({ doc: '' }),
      finalState,
      commands as any
    );

    expect(result.stars).toBe(3);
  });
});
```

### 8.4 Integration Test Examples

**File:** `src/components/game/VimEditor.test.tsx`

```typescript
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { VimEditor } from './VimEditor';

describe('VimEditor', () => {
  it('renders with initial text', () => {
    render(<VimEditor initialText="Hello World" />);
    expect(screen.getByText(/Hello World/)).toBeInTheDocument();
  });

  it('starts in normal mode', () => {
    const onModeChange = vi.fn();
    render(
      <VimEditor
        initialText="test"
        onModeChange={onModeChange}
      />
    );

    expect(onModeChange).toHaveBeenCalledWith('normal');
  });

  it('switches to insert mode on i key', async () => {
    const onModeChange = vi.fn();
    render(
      <VimEditor
        initialText="test"
        onModeChange={onModeChange}
      />
    );

    const editor = screen.getByRole('textbox');
    await userEvent.click(editor);
    await userEvent.keyboard('i');

    expect(onModeChange).toHaveBeenCalledWith('insert');
  });

  it('tracks commands', async () => {
    const onCommandExecuted = vi.fn();
    render(
      <VimEditor
        initialText="hello world"
        onCommandExecuted={onCommandExecuted}
      />
    );

    const editor = screen.getByRole('textbox');
    await userEvent.click(editor);
    await userEvent.keyboard('w');

    expect(onCommandExecuted).toHaveBeenCalled();
  });
});
```

**File:** `src/stores/gameStore.test.ts`

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { useGameStore } from './gameStore';

describe('gameStore', () => {
  beforeEach(() => {
    // Reset store before each test
    useGameStore.setState({
      progress: {
        currentLevel: 1,
        completedLevels: [],
        levelScores: {},
        unlockedAchievements: [],
      },
      statistics: {
        totalPlayTime: 0,
        totalMoves: 0,
        totalLevelsCompleted: 0,
        totalStarsEarned: 0,
        averageStarsPerLevel: 0,
        efficiencyRating: 0,
        firstPlayedAt: Date.now(),
        lastPlayedAt: Date.now(),
      },
    });
  });

  it('completes a level and updates progress', () => {
    const { completeLevel } = useGameStore.getState();

    completeLevel(1, 3, 10, 45);

    const state = useGameStore.getState();
    expect(state.progress.completedLevels).toContain(1);
    expect(state.progress.levelScores[1]).toEqual({
      stars: 3,
      moves: 10,
      timeSeconds: 45,
      completedAt: expect.any(Number),
      attempts: 1,
    });
    expect(state.progress.currentLevel).toBe(2);
  });

  it('updates statistics on level completion', () => {
    const { completeLevel } = useGameStore.getState();

    completeLevel(1, 3, 10, 45);

    const state = useGameStore.getState();
    expect(state.statistics.totalMoves).toBe(10);
    expect(state.statistics.totalLevelsCompleted).toBe(1);
    expect(state.statistics.totalStarsEarned).toBe(3);
  });

  it('allows replaying levels with better scores', () => {
    const { completeLevel } = useGameStore.getState();

    // First attempt: 2 stars
    completeLevel(1, 2, 15, 60);

    // Second attempt: 3 stars
    completeLevel(1, 3, 10, 45);

    const state = useGameStore.getState();
    expect(state.progress.levelScores[1].stars).toBe(3);
    expect(state.progress.levelScores[1].attempts).toBe(2);
  });
});
```

### 8.5 E2E Test Examples

**File:** `e2e/game-flow.spec.ts`

```typescript
import { test, expect } from '@playwright/test';

test.describe('Complete Game Flow', () => {
  test('new user completes first level', async ({ page }) => {
    await page.goto('/');

    // Navigate to first level
    await page.click('text=Start Learning');
    await expect(page).toHaveURL('/level/1');

    // Wait for editor to load
    await page.waitForSelector('.cm-editor');

    // Check mode indicator shows NORMAL
    await expect(page.locator('[data-testid="mode-indicator"]'))
      .toHaveText('NORMAL');

    // Complete level 1 (move to X using hjkl)
    await page.keyboard.press('j');
    await page.keyboard.press('j');
    await page.keyboard.press('j');
    await page.keyboard.press('l');
    await page.keyboard.press('l');
    await page.keyboard.press('l');
    await page.keyboard.press('l');

    // Check for completion modal
    await expect(page.locator('[data-testid="level-complete"]'))
      .toBeVisible();

    // Check stars awarded (should be 3 for optimal)
    await expect(page.locator('[data-testid="star-rating"]'))
      .toHaveAttribute('data-stars', '3');

    // Proceed to next level
    await page.click('text=Next Level');
    await expect(page).toHaveURL('/level/2');
  });

  test('progress persists across sessions', async ({ page, context }) => {
    // Complete level 1
    await page.goto('/level/1');
    await page.waitForSelector('.cm-editor');

    // Type commands to complete level
    await page.keyboard.type('jjjllll');

    await expect(page.locator('[data-testid="level-complete"]'))
      .toBeVisible();

    // Close page and reopen in new context
    await page.close();

    const newPage = await context.newPage();
    await newPage.goto('/');

    // Navigate to progress page
    await newPage.click('text=Progress');

    // Verify level 1 is marked as completed
    await expect(newPage.locator('[data-testid="level-1-score"]'))
      .toBeVisible();

    await expect(newPage.locator('[data-testid="total-stars"]'))
      .toContainText('3');
  });

  test('hints can be viewed', async ({ page }) => {
    await page.goto('/level/1');
    await page.waitForSelector('.cm-editor');

    // Click hint button
    await page.click('[data-testid="hint-button"]');

    // Verify hint is displayed
    await expect(page.locator('[data-testid="hint-panel"]'))
      .toBeVisible();

    await expect(page.locator('[data-testid="hint-text"]'))
      .toContainText('h to move left');
  });
});
```

**File:** `e2e/accessibility.spec.ts`

```typescript
import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y } from 'axe-playwright';

test.describe('Accessibility', () => {
  test('home page has no accessibility violations', async ({ page }) => {
    await page.goto('/');
    await injectAxe(page);
    await checkA11y(page);
  });

  test('game page has no accessibility violations', async ({ page }) => {
    await page.goto('/level/1');
    await injectAxe(page);
    await checkA11y(page);
  });

  test('can navigate with keyboard only', async ({ page }) => {
    await page.goto('/');

    // Tab through interactive elements
    await page.keyboard.press('Tab');
    await expect(page.locator('a:focus')).toBeVisible();

    // Activate link with Enter
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/level/);
  });

  test('has proper ARIA labels', async ({ page }) => {
    await page.goto('/level/1');

    await expect(page.locator('[aria-label="VIM mode indicator"]'))
      .toBeVisible();

    await expect(page.locator('[aria-label="Move counter"]'))
      .toBeVisible();

    await expect(page.locator('[aria-label="Hint panel"]'))
      .toBeVisible();
  });
});
```

### 8.6 Test Scripts (package.json)

```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "test:e2e:debug": "playwright test --debug",
    "test:all": "npm run test:coverage && npm run test:e2e"
  }
}
```

### 8.7 Testing VIM Keybindings

**Strategy:**
1. **Mock Editor State** - Create test utilities to simulate editor state
2. **Command Verification** - Test that keystrokes generate correct commands
3. **Output Verification** - Test that commands produce expected text changes
4. **Mode Verification** - Test that mode changes occur correctly

**Example Test Utility:**

```typescript
// src/test/helpers.ts

import { EditorView } from '@codemirror/view';
import { EditorState } from '@codemirror/state';
import { createVimExtensions } from '@/lib/vim/extensions';

export function createTestEditor(initialText: string) {
  const commands: Command[] = [];
  const modes: VimMode[] = [];

  const extensions = createVimExtensions(
    cmd => commands.push(cmd),
    mode => modes.push(mode)
  );

  const state = EditorState.create({
    doc: initialText,
    extensions,
  });

  const view = new EditorView({
    state,
    parent: document.body,
  });

  return {
    view,
    commands,
    modes,
    getText: () => view.state.doc.toString(),
    destroy: () => view.destroy(),
  };
}

export async function typeKeys(editor: EditorView, keys: string) {
  for (const key of keys) {
    // Simulate key press
    const event = new KeyboardEvent('keydown', { key });
    editor.contentDOM.dispatchEvent(event);
    await new Promise(resolve => setTimeout(resolve, 10));
  }
}
```

---

## 9. Development Setup

### 9.1 Initial Project Setup

**Step 1: Create Vite Project**

```bash
npm create vite@latest vimquest -- --template react-ts
cd vimquest
npm install
```

**Step 2: Install Dependencies**

```bash
# Core dependencies
npm install react@18.2.0 react-dom@18.2.0
npm install zustand@4.4.0
npm install @uiw/react-codemirror@4.21.0
npm install codemirror@6.0.1
npm install @codemirror/state@6.0.0
npm install @codemirror/view@6.0.0
npm install @replit/codemirror-vim@6.0.0

# UI dependencies
npm install tailwindcss@3.4.0 postcss autoprefixer
npm install framer-motion@10.0.0
npm install lucide-react@0.300.0
npm install react-confetti@6.1.0
npm install clsx@2.0.0
npm install react-router-dom@6.20.0

# Dev dependencies
npm install -D typescript@5.0.0
npm install -D @types/react@18.2.0
npm install -D @types/react-dom@18.2.0
npm install -D @vitejs/plugin-react@4.2.0
npm install -D vite@5.0.0

# Testing dependencies
npm install -D vitest@1.0.0
npm install -D @vitest/ui@1.0.0
npm install -D @testing-library/react@14.0.0
npm install -D @testing-library/jest-dom@6.0.0
npm install -D @testing-library/user-event@14.0.0
npm install -D jsdom@23.0.0
npm install -D playwright@1.40.0
npm install -D @playwright/test@1.40.0

# Linting
npm install -D eslint@8.55.0
npm install -D @typescript-eslint/eslint-plugin@6.15.0
npm install -D @typescript-eslint/parser@6.15.0
npm install -D eslint-plugin-react-hooks@4.6.0
npm install -D prettier@3.1.0
```

### 9.2 Configuration Files

#### `vite.config.ts`

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  server: {
    port: 5173,
    open: true,
  },

  build: {
    target: 'esnext',
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          editor: ['codemirror', '@uiw/react-codemirror', '@replit/codemirror-vim'],
          ui: ['framer-motion', 'lucide-react', 'react-confetti'],
        },
      },
    },
  },

  optimizeDeps: {
    include: ['codemirror', '@replit/codemirror-vim'],
  },
});
```

#### `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,

    /* Path mapping */
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

#### `tailwind.config.js`

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // VIM-inspired color scheme
        vim: {
          normal: '#81A1C1',
          insert: '#A3BE8C',
          visual: '#B48EAD',
          command: '#EBCB8B',
        },
        // Dark theme
        dark: {
          bg: '#2E3440',
          surface: '#3B4252',
          elevated: '#434C5E',
          text: '#ECEFF4',
          muted: '#D8DEE9',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
```

#### `vitest.config.ts`

```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],

  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],

    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      exclude: [
        'node_modules/',
        'src/test/',
        '**/*.test.{ts,tsx}',
        '**/*.spec.{ts,tsx}',
      ],
      lines: 80,
      functions: 80,
      branches: 80,
      statements: 80,
    },
  },

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

#### `playwright.config.ts`

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['html'],
    ['list'],
  ],

  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  },
});
```

#### `.eslintrc.cjs`

```javascript
module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
  },
}
```

#### `.prettierrc`

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "arrowParens": "avoid"
}
```

### 9.3 Package.json Scripts

```json
{
  "name": "vimquest",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "lint:fix": "eslint . --ext ts,tsx --fix",
    "format": "prettier --write \"src/**/*.{ts,tsx,css}\"",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "test:e2e:debug": "playwright test --debug",
    "test:all": "npm run test:coverage && npm run test:e2e",
    "type-check": "tsc --noEmit"
  }
}
```

### 9.4 Git Setup

**`.gitignore`**

```
# Dependencies
node_modules/

# Build outputs
dist/
dist-ssr/

# Testing
coverage/
.nyc_output/
playwright-report/
test-results/

# Editor
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Environment
.env
.env.local
.env.*.local

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*
```

### 9.5 Development Workflow

**Daily Development:**

```bash
# Start dev server
npm run dev

# In another terminal: Run tests in watch mode
npm run test

# Check types
npm run type-check

# Lint and format
npm run lint:fix
npm run format
```

**Pre-commit:**

```bash
npm run lint
npm run type-check
npm run test:all
```

**Pre-push:**

```bash
npm run build
```

---

## 10. Implementation Plan

### 10.1 Phase 1: Foundation (Week 1-3)

#### Week 1: Project Setup

**Days 1-2: Scaffolding**
- [ ] Initialize Vite project with React + TypeScript
- [ ] Install all dependencies
- [ ] Configure Tailwind CSS
- [ ] Set up ESLint and Prettier
- [ ] Create directory structure
- [ ] Initialize Git repository
- [ ] Set up basic routing (React Router)
- [ ] Create placeholder pages (Home, LevelSelect, Game)

**Days 3-4: Type System**
- [ ] Define all TypeScript types in `src/types/`
  - [ ] `vim.ts` - VIM types
  - [ ] `level.ts` - Level types
  - [ ] `game.ts` - Game state types
  - [ ] `achievement.ts` - Achievement types
- [ ] Create store type definitions
- [ ] Document type relationships

**Day 5: UI Component Library**
- [ ] Create basic UI components in `src/components/ui/`
  - [ ] Button component
  - [ ] Card component
  - [ ] Modal component
  - [ ] Badge component
- [ ] Set up Tailwind theme
- [ ] Create layout components (Header, Footer, PageLayout)

**Milestone 1:** Project scaffolded, types defined, basic UI ready

---

#### Week 2: CodeMirror Integration

**Days 1-2: Basic Editor**
- [ ] Integrate CodeMirror 6
- [ ] Add VIM extension from @replit/codemirror-vim
- [ ] Create VimEditor component
- [ ] Test basic VIM functionality (hjkl, modes)
- [ ] Verify mode switching works

**Days 3-4: Command Tracking**
- [ ] Implement command tracking extension
- [ ] Create command parser
- [ ] Build CommandDisplay component
- [ ] Create ModeIndicator component
- [ ] Test command capture

**Day 5: Editor Polish**
- [ ] Add editor theming
- [ ] Implement line numbers
- [ ] Add syntax highlighting (if needed)
- [ ] Test editor performance
- [ ] Handle edge cases (empty document, etc.)

**Milestone 2:** CodeMirror working with VIM, commands tracked

---

#### Week 3: State Management & Level System

**Days 1-2: Zustand Stores**
- [ ] Implement gameStore with persistence
- [ ] Implement levelStore (session-only)
- [ ] Implement uiStore
- [ ] Write unit tests for stores
- [ ] Test localStorage persistence

**Days 3-4: Level Framework**
- [ ] Create Level type and interfaces
- [ ] Implement ExactTextValidator
- [ ] Create level loading system
- [ ] Build LevelManager module
- [ ] Write unit tests for validation

**Day 5: First Level**
- [ ] Create Level 1 definition (h/j/k/l navigation)
- [ ] Implement level completion flow
- [ ] Test level loading and validation
- [ ] Create basic Game page layout

**Milestone 3:** State management working, first level playable

---

### 10.2 Phase 2: Core Game Loop (Week 4-7)

#### Week 4: Game UI

**Days 1-2: Game Page Components**
- [ ] Build GameLayout component
- [ ] Create HintPanel component
- [ ] Create ProgressBar component
- [ ] Create GoalDisplay component
- [ ] Wire up all components with stores

**Days 3-4: Level Completion**
- [ ] Create LevelComplete modal
- [ ] Add star rating display
- [ ] Implement confetti effect
- [ ] Add navigation buttons (Next, Retry, Level Select)
- [ ] Test completion flow

**Day 5: Testing**
- [ ] Write integration tests for Game page
- [ ] Test level completion flow
- [ ] Test state persistence
- [ ] Fix bugs

**Milestone 4:** Complete game loop working for one level

---

#### Week 5-6: Beginner Levels (1-5)

**Level 1: h/j/k/l Navigation**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Level 2: w/b/e Word Motions**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Level 3: 0/$/gg/G Line Navigation**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Level 4: f/t Character Search**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Level 5: Combined Motions**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Milestone 5:** Beginner tier (5 levels) complete and tested

---

#### Week 7: Intermediate Levels (6-10)

**Level 6: Delete Operations**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Level 7: Yank and Put**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Level 8: Change Operation**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Level 9: Visual Mode**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Level 10: Undo/Redo**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Milestone 6:** Intermediate tier (10 levels total) complete

---

### 10.3 Phase 3: Advanced Content (Week 8-9)

#### Week 8: Advanced Levels (11-15)

**Level 11: Text Objects (iw/aw)**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Level 12: Quote/Bracket Text Objects**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Level 13: Search and Substitute**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Level 14: Dot Command**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Level 15: Master Challenge**
- [ ] Define level content
- [ ] Create validator
- [ ] Write tests
- [ ] Playtest and adjust difficulty

**Milestone 7:** All 15 MVP levels complete

---

#### Week 9: Level Selection & Navigation

**Days 1-2: Level Select Page**
- [ ] Create LevelCard component
- [ ] Create LevelGrid component
- [ ] Create TierHeader component
- [ ] Implement level unlocking logic
- [ ] Show stars and completion status

**Days 3-4: Progress & Stats**
- [ ] Create Progress page
- [ ] Build StatCard components
- [ ] Implement statistics calculations
- [ ] Create ProgressChart (optional)
- [ ] Show level history

**Day 5: Navigation & Polish**
- [ ] Implement routing between pages
- [ ] Add breadcrumbs/navigation
- [ ] Ensure smooth transitions
- [ ] Test complete user flow

**Milestone 8:** Full level progression system working

---

### 10.4 Phase 4: Game Features (Week 10-11)

#### Week 10: Achievements & Hints

**Days 1-2: Achievement System**
- [ ] Define achievement conditions
- [ ] Implement achievement checker
- [ ] Create AchievementCard component
- [ ] Create AchievementToast component
- [ ] Build Achievements page
- [ ] Write tests for achievement logic

**Days 3-4: Hint System**
- [ ] Implement hint viewing logic
- [ ] Track hints viewed per level
- [ ] Create hint UI with progressive reveal
- [ ] Add tutorial/onboarding for Level 1
- [ ] Test hint system

**Day 5: CheatSheet**
- [ ] Create CheatSheet component
- [ ] Add VIM command reference
- [ ] Make toggleable
- [ ] Responsive design
- [ ] Test across devices

**Milestone 9:** Achievements and hints working

---

#### Week 11: Polish & Settings

**Days 1-2: Settings Page**
- [ ] Create Settings page
- [ ] Add preference toggles (hints, cheat sheet, animations)
- [ ] Implement theme toggle (if time permits)
- [ ] Add data export/import
- [ ] Add progress reset

**Days 3-4: Animations & Feedback**
- [ ] Add Framer Motion transitions
- [ ] Implement confetti for 3-star completion
- [ ] Add loading states
- [ ] Smooth page transitions
- [ ] Sound effects (optional, toggleable)

**Day 5: Accessibility**
- [ ] Add ARIA labels
- [ ] Test keyboard navigation
- [ ] Ensure focus indicators
- [ ] Test with screen reader
- [ ] Fix accessibility issues

**Milestone 10:** Polish complete, settings working

---

### 10.5 Phase 5: Testing & Launch Prep (Week 12)

#### Week 12: Comprehensive Testing

**Days 1-2: Unit & Integration Tests**
- [ ] Achieve >80% coverage for critical modules
- [ ] Write missing unit tests
- [ ] Write integration tests for all stores
- [ ] Test all level validators
- [ ] Fix bugs discovered

**Days 3-4: E2E Testing**
- [ ] Write E2E tests for complete user flows
- [ ] Test level completion flow
- [ ] Test persistence across sessions
- [ ] Test on Chrome, Firefox, Safari
- [ ] Fix cross-browser issues

**Day 5: Performance & Optimization**
- [ ] Profile application with React DevTools
- [ ] Optimize bundle size
- [ ] Test on slow connections
- [ ] Ensure <50ms keystroke latency
- [ ] Fix performance issues

**Milestone 11:** All tests passing, performance optimized

---

#### Week 13: Beta Testing & Launch

**Days 1-2: Beta Testing**
- [ ] Deploy to staging environment
- [ ] Recruit 5-10 beta testers
- [ ] Collect feedback
- [ ] Fix critical bugs
- [ ] Adjust level difficulty based on feedback

**Days 3-4: Documentation & Deployment**
- [ ] Write comprehensive README
- [ ] Document architecture
- [ ] Create user guide
- [ ] Set up production deployment (Vercel/Netlify)
- [ ] Configure CI/CD pipeline

**Day 5: Launch**
- [ ] Final testing
- [ ] Deploy to production
- [ ] Announce launch
- [ ] Monitor for issues
- [ ] Celebrate! 🎉

**Milestone 12:** VimQuest MVP launched!

---

### 10.6 Implementation Dependencies

**Critical Path:**

```
Week 1: Project Setup
   ↓
Week 2: CodeMirror Integration
   ↓
Week 3: State Management + First Level
   ↓
Week 4: Game UI + Completion Flow
   ↓
Week 5-7: All 15 Levels
   ↓
Week 8-9: Level Select + Progress
   ↓
Week 10-11: Achievements + Polish
   ↓
Week 12-13: Testing + Launch
```

**Parallel Work Opportunities:**

- While building levels, can work on UI polish
- While implementing achievements, can work on settings
- Unit tests can be written alongside features

**Blockers to Avoid:**

- Don't start levels until validation framework is solid
- Don't add animations until core gameplay works
- Don't deploy until cross-browser testing is complete

---

### 10.7 Success Criteria

**MVP Launch Checklist:**

**Functionality:**
- [ ] All 15 levels completable
- [ ] Level validation works correctly
- [ ] Progress persists across sessions
- [ ] Star rating system works
- [ ] Achievements unlock properly
- [ ] Hints are accessible
- [ ] All navigation flows work

**Quality:**
- [ ] >80% unit test coverage
- [ ] E2E tests cover critical flows
- [ ] No critical bugs
- [ ] Keystroke latency <50ms
- [ ] Works on Chrome, Firefox, Safari
- [ ] Mobile-responsive (even if not playable)

**User Experience:**
- [ ] First-time user can complete Level 1
- [ ] Instructions are clear
- [ ] Feedback is immediate
- [ ] Celebrations feel rewarding
- [ ] Progression feels natural

**Performance:**
- [ ] Initial load <2 seconds
- [ ] Bundle size <500KB (gzipped)
- [ ] No memory leaks during extended play
- [ ] 60fps animations

**Documentation:**
- [ ] README with setup instructions
- [ ] Architecture documented
- [ ] Code comments for complex logic
- [ ] User guide/help section

---

## Conclusion

This architecture document provides a complete blueprint for building VimQuest. The Builder agent should follow this plan sequentially, starting with Phase 1 and progressing through each week.

**Key Principles:**

1. **Build incrementally** - Get each phase working before moving on
2. **Test continuously** - Write tests alongside features
3. **Stay focused** - Resist scope creep, stick to 15 levels
4. **Prioritize accuracy** - VIM behavior must be correct
5. **Optimize for learning** - User experience is paramount

**Next Steps:**

1. Review this architecture document
2. Set up development environment (Phase 1, Week 1, Days 1-2)
3. Begin implementation following the ordered plan
4. Report progress and blockers regularly

Good luck building VimQuest! 🚀
