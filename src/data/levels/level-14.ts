import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `Add semicolon here
Add semicolon here
Add semicolon here`;

const goalText = `Add semicolon here;
Add semicolon here;
Add semicolon here;`;

const level: Level = {
  id: 14,
  tier: 'advanced',
  title: 'The Dot Command',
  description: 'Learn to repeat the last change with the dot (.) command',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 0 },
  allowedModes: ['normal', 'insert'],

  hints: [
    'The . command repeats your last change',
    'Go to end of first line with $',
    'Append semicolon with a; then Esc',
    'Move to next line with j, then press . to repeat',
  ],

  tutorial: `The Dot Command - Repeat Last Change:

  . = repeat last change

This is one of VIM's most powerful features!

Example workflow:
1. Make a change (e.g., add semicolon: a;<Esc>)
2. Move to next location (j)
3. Press . to repeat the change
4. Repeat as needed

Your goal: Add semicolon to end of each line
Try: A;<Esc> j . j .`,

  optimalMoves: 7, // A, ;, Esc, j, ., j, .

  validator: new ExactTextValidator(goalText, 7),

  tags: ['dot-command', 'repeat', 'efficiency'],
};

export default level;
