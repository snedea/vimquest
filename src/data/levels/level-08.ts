import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `Change this old text to something new.`;
const goalText = `Change this fresh text to something new.`;

const level: Level = {
  id: 8,
  tier: 'intermediate',
  title: 'Change Operation',
  description: 'Learn to change text with c + motion',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 12 }, // At "old"
  allowedModes: ['normal', 'insert'],

  hints: [
    'c changes text (deletes and enters insert mode)',
    'cw changes from cursor to end of word',
    'After changing, type the new text and press Esc',
    'Try: cw fresh <Esc>',
  ],

  tutorial: `Change command combines delete and insert:

  c{motion} = delete and enter insert mode
  cw = change word
  c$ = change to end of line
  cc = change entire line

Your goal: Change "old" to "fresh"
Steps: Position on "old", cw, type "fresh", Esc`,

  optimalMoves: 4, // cw, type "fresh", Esc

  validator: new ExactTextValidator(goalText, 4),

  tags: ['operations', 'change', 'insert'],
};

export default level;
