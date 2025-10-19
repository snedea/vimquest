import { Command, CommandType, VimMode, Position } from '@/types/vim';

/**
 * Parse a keystroke sequence into a command type
 */
export function parseCommandType(keys: string, mode: VimMode): CommandType {
  // Handle mode changes
  if (mode === 'normal') {
    if (['i', 'a', 'I', 'A', 'o', 'O'].includes(keys)) {
      return 'mode-change';
    }
    if (keys === 'v' || keys === 'V' || keys === '<C-v>') {
      return 'mode-change';
    }
  }

  // Handle undo/redo
  if (keys === 'u' || keys === '<C-r>') {
    return 'undo-redo';
  }

  // Handle operations (delete, yank, change)
  if (['d', 'y', 'c', 'x', 'X', 's', 'D', 'C', 'Y'].some((op) => keys.startsWith(op))) {
    return 'operation';
  }

  // Handle text objects
  if (keys.includes('iw') || keys.includes('aw') || keys.match(/[ia]["'{}[\]()<>]/)) {
    return 'text-object';
  }

  // Handle insert mode text
  if (mode === 'insert' && keys.length === 1) {
    return 'insert';
  }

  // Default to motion for navigation commands
  return 'motion';
}

/**
 * Create a command object from editor state changes
 */
export function createCommand(
  keys: string,
  mode: VimMode,
  startPos: Position,
  endPos: Position,
  affectedText?: string
): Command {
  return {
    type: parseCommandType(keys, mode),
    keys,
    timestamp: Date.now(),
    startPosition: startPos,
    endPosition: endPos,
    affectedText,
    mode,
  };
}

/**
 * Simplify command history by combining related commands
 */
export function simplifyCommandHistory(commands: Command[]): Command[] {
  // For now, return as-is. Could implement optimizations later.
  // Examples: combine sequential inserts, group related operations
  return commands;
}

/**
 * Count meaningful moves (exclude mode changes and minor operations)
 */
export function countMeaningfulMoves(commands: Command[]): number {
  return commands.filter((cmd) => {
    // Don't count mode changes as moves
    if (cmd.type === 'mode-change') return false;

    // Count everything else
    return true;
  }).length;
}

/**
 * Format command for display
 */
export function formatCommandForDisplay(command: Command): string {
  const { keys } = command;

  // Special formatting for specific commands
  if (keys === '<Esc>') return 'ESC';
  if (keys === '<C-r>') return 'Ctrl+R';
  if (keys.startsWith('<')) return keys.slice(1, -1);

  return keys;
}
