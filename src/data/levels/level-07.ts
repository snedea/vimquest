import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `First line
Second line`;

const goalText = `Second line
First line`;

const level: Level = {
  id: 7,
  tier: 'intermediate',
  title: 'Yank and Put',
  description: 'Learn to copy (yank) and paste (put) text',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 0 },
  allowedModes: ['normal'],

  hints: [
    'yy yanks (copies) the current line',
    'p puts (pastes) the yanked text after the cursor',
    'P puts (pastes) before the cursor',
    'dd deletes and yanks the line',
  ],

  tutorial: `Yank and Put commands:

  y = yank (copy) operator
  yy = yank current line
  yw = yank word
  p = put (paste) after cursor
  P = put before cursor

Your goal: Swap the two lines.
Hint: Delete first line (dd) and paste after second (p).`,

  optimalMoves: 3, // dd, j, p

  validator: new ExactTextValidator(goalText, 3),

  tags: ['operations', 'yank', 'put', 'copy-paste'],
};

export default level;
