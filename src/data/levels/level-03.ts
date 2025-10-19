import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `First line of text
Second line of text
Third line of text
Fourth line of text
Fifth line of text`;

const goalText = initialText;

const level: Level = {
  id: 3,
  tier: 'beginner',
  title: 'Line Navigation',
  description: 'Learn to navigate to line start/end: 0 (start), $ (end), gg (top), G (bottom)',

  initialText,
  goalText,

  cursorStart: { line: 2, column: 5 },
  allowedModes: ['normal'],

  hints: [
    '0 moves to the start of the line',
    '$ moves to the end of the line',
    'gg moves to the first line',
    'G moves to the last line',
  ],

  tutorial: `Line navigation shortcuts:

  0 = start of line
  $ = end of line
  gg = first line of file
  G = last line of file

Practice moving around efficiently!`,

  optimalMoves: 5,

  validator: new ExactTextValidator(goalText, 5),

  tags: ['motions', 'lines', 'navigation'],
};

export default level;
