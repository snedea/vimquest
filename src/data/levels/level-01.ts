import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `Move to the X below:


    X


Use h, j, k, l keys to move`;

const goalText = initialText; // Goal is just to reach the X

const level: Level = {
  id: 1,
  tier: 'beginner',
  title: 'Welcome to VIM',
  description: 'Learn the basic movement keys: h (left), j (down), k (up), l (right)',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 0 },
  allowedModes: ['normal'],

  hints: [
    'Use h to move left, j to move down, k to move up, and l to move right',
    'Try pressing j to move down three times',
    'Then press l to move right four times to reach the X',
  ],

  tutorial: `Welcome to VimQuest!

In VIM, you navigate using the keys h, j, k, l:
  h = left ←
  j = down ↓
  k = up ↑
  l = right →

Your goal: Move the cursor to the X character.

Press any key to begin!`,

  optimalMoves: 7, // 3 down + 4 right

  validator: new ExactTextValidator(goalText, 7),

  tags: ['motions', 'navigation', 'tutorial'],
};

export default level;
