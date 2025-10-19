import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `the quick brown fox jumps over the lazy dog`;
const goalText = initialText;

const level: Level = {
  id: 2,
  tier: 'beginner',
  title: 'Word-wise Movement',
  description: 'Learn to move by words: w (next word), b (back word), e (end of word)',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 0 }, // Start at 't' in 'the'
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

  optimalMoves: 8, // Using w to jump to each word

  validator: new ExactTextValidator(goalText, 8),

  tags: ['motions', 'words'],
};

export default level;
