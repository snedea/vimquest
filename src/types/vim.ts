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
 * Cursor position in the editor
 */
export interface Position {
  line: number;
  column: number;
}

/**
 * Command type classification
 */
export type CommandType =
  | 'motion' // h, j, k, l, w, b, e, etc.
  | 'operation' // d, y, c, etc.
  | 'text-object' // iw, aw, i", a{, etc.
  | 'mode-change' // i, a, v, etc.
  | 'insert' // Actual text insertion
  | 'undo-redo'; // u, Ctrl+r

/**
 * Individual VIM command executed by the user
 */
export interface Command {
  type: CommandType;
  keys: string; // Raw keystroke sequence
  timestamp: number; // When executed
  startPosition: Position; // Cursor before command
  endPosition: Position; // Cursor after command
  affectedText?: string; // Text affected by operation
  mode: VimMode; // Mode when executed
}

/**
 * VIM command pattern for validation
 */
export interface CommandPattern {
  operator?: string; // d, y, c, etc.
  motion?: string; // w, b, e, $, etc.
  count?: number; // Multiplier
  textObject?: string; // iw, aw, i", etc.
}

/**
 * Editor options for VIM mode
 */
export interface EditorOptions {
  readOnly?: boolean;
  theme?: 'light' | 'dark';
  lineNumbers?: boolean;
  highlightActiveLine?: boolean;
}
