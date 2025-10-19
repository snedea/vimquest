import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `Find the character 'x' in this sentence quickly.`;
const goalText = initialText;

const level: Level = {
  id: 4,
  tier: 'beginner',
  title: 'Character Search',
  description: 'Learn to search for characters: f (find forward), t (until), F (find backward)',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 0 },
  allowedModes: ['normal'],

  hints: [
    'f{char} finds the next occurrence of a character on the current line',
    "Try fx to find the 'x' in the sentence",
    '; repeats the last f/t search forward',
    ', repeats the last f/t search backward',
  ],

  tutorial: `Character search commands:

  f{char} = find next occurrence of char
  F{char} = find previous occurrence of char
  t{char} = move until (before) char
  T{char} = move until (before) char backward
  ; = repeat last search
  , = repeat last search backward

Practice finding the 'x' quickly!`,

  optimalMoves: 4,

  validator: new ExactTextValidator(goalText, 4),

  tags: ['motions', 'search', 'character'],
};

export default level;
