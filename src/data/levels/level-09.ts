import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `Keep this line
Delete this line
Delete this line too
Keep this line too`;

const goalText = `Keep this line
Keep this line too`;

const level: Level = {
  id: 9,
  tier: 'intermediate',
  title: 'Visual Mode',
  description: 'Learn to select and delete text in visual mode',

  initialText,
  goalText,

  cursorStart: { line: 1, column: 0 },
  allowedModes: ['normal', 'visual', 'visual-line'],

  hints: [
    'v enters visual mode for character selection',
    'V enters visual-line mode to select entire lines',
    'Once selected, d deletes the selection',
    'Try: V, j, d to delete two lines',
  ],

  tutorial: `Visual mode for selection:

  v = visual mode (character-wise)
  V = visual-line mode (line-wise)
  <C-v> = visual-block mode

After selecting:
  d = delete selection
  y = yank selection
  c = change selection

Your goal: Delete lines 2 and 3.`,

  optimalMoves: 3, // V, j, d

  validator: new ExactTextValidator(goalText, 3),

  tags: ['visual', 'selection', 'delete'],
};

export default level;
