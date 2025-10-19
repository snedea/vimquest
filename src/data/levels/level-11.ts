import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `The "quoted text" should be changed.`;
const goalText = `The "new text" should be changed.`;

const level: Level = {
  id: 11,
  tier: 'advanced',
  title: 'Text Objects: Inner Word',
  description: 'Learn text objects like iw (inner word) and aw (around word)',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 5 }, // Inside "quoted"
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

  optimalMoves: 8, // ciw, type "new", Esc, w, ciw, type "text", Esc

  validator: new ExactTextValidator(goalText, 8),

  tags: ['text-objects', 'change', 'efficiency'],
};

export default level;
