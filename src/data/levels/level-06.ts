import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `Delete this word from this sentence.`;
const goalText = `Delete from this sentence.`;

const level: Level = {
  id: 6,
  tier: 'intermediate',
  title: 'Delete Operations',
  description: 'Learn to delete text with d + motion combinations',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 7 }, // At start of "this"
  allowedModes: ['normal'],

  hints: [
    'd + motion deletes text. For example: dw deletes a word',
    'Position cursor at "this" and use dw to delete it',
    'Then use dw again to delete "word" ',
    'You can also use d2w to delete two words at once!',
  ],

  tutorial: `The delete operator 'd' must be combined with a motion:

  dw = delete word (from cursor to start of next word)
  db = delete back a word
  d$ = delete to end of line
  dd = delete entire line

Combine with counts: d3w deletes three words

Your goal: Remove "this word " from the sentence.`,

  optimalMoves: 4, // Move to position, d2w to delete two words

  validator: new ExactTextValidator(goalText, 4),

  tags: ['operations', 'delete', 'motions'],
};

export default level;
