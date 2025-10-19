import { EditorState } from '@codemirror/state';
import { Command, VimMode, Position } from './vim';

/**
 * Level difficulty tier
 */
export type LevelTier = 'beginner' | 'intermediate' | 'advanced';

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
  tutorial?: string; // Initial tutorial text

  // Scoring
  optimalMoves: number;

  // Validation
  validator: LevelValidator;

  // Progression
  prerequisites?: number[]; // Level IDs that must be completed

  // Metadata
  tags?: string[]; // e.g., ['motions', 'delete', 'word-objects']
}

/**
 * Level completion score
 */
export interface LevelScore {
  stars: 1 | 2 | 3;
  moves: number;
  timeSeconds: number;
  completedAt: number; // timestamp
  attempts: number;
}

/**
 * Level session state (temporary, not persisted)
 */
export interface LevelSession {
  levelId: number;
  startTime: number;
  moveCount: number;
  commandHistory: Command[];
  hintsViewed: number;
  isComplete: boolean;
}
