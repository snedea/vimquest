import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `This is the correct text.`;
const goalText = initialText;

const level: Level = {
  id: 10,
  tier: 'intermediate',
  title: 'Undo and Redo',
  description: 'Learn to undo (u) and redo (Ctrl+r) changes',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 0 },
  allowedModes: ['normal', 'insert'],

  hints: [
    'u undoes the last change',
    'Ctrl+r redoes (undoes the undo)',
    'Make a change, undo it, and redo it',
    'Try: dw to delete a word, u to undo, Ctrl+r to redo',
  ],

  tutorial: `Undo and Redo:

  u = undo last change
  <C-r> = redo (undo the undo)
  U = undo all changes on current line

Practice:
1. Delete a word with dw
2. Undo with u
3. Redo with Ctrl+r
4. Undo again to restore original`,

  optimalMoves: 4, // dw, u, Ctrl+r, u

  validator: new ExactTextValidator(goalText, 4),

  tags: ['undo', 'redo', 'history'],
};

export default level;
