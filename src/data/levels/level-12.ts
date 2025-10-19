import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `const text = "old value";`;
const goalText = `const text = "new value";`;

const level: Level = {
  id: 12,
  tier: 'advanced',
  title: 'Quote Text Objects',
  description: 'Learn to work with quoted text: i" (inner quotes), a" (around quotes)',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 15 }, // Inside quotes
  allowedModes: ['normal', 'insert'],

  hints: [
    'i" selects text inside quotes (not including quotes)',
    'a" selects text including quotes',
    'ci" changes text inside quotes',
    'Position anywhere inside quotes and use ci"',
  ],

  tutorial: `Quote and bracket text objects:

  i" = inside double quotes
  i' = inside single quotes
  i( or i) = inside parentheses
  i{ or i} = inside braces
  i[ or i] = inside brackets

  a" = around quotes (includes quotes)
  a( = around parentheses (includes parens)

Your goal: Change "old value" to "new value"
Try: ci" new value <Esc>`,

  optimalMoves: 4, // ci", type "new value", Esc

  validator: new ExactTextValidator(goalText, 4),

  tags: ['text-objects', 'quotes', 'brackets'],
};

export default level;
