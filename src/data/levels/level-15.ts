import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `function oldName(param) {
  const oldName = param;
  return oldName.value;
}`;

const goalText = `function newName(param) {
  const newName = param;
  return newName.value;
}`;

const level: Level = {
  id: 15,
  tier: 'advanced',
  title: 'Master Challenge: Refactoring',
  description: 'Combine all skills to refactor code efficiently',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 0 },
  allowedModes: ['normal', 'insert', 'visual', 'command'],

  hints: [
    'You need to rename "oldName" to "newName" in three places',
    'Use search to find occurrences: /oldName',
    'Use ciw to change each word efficiently',
    'Use n to jump to next match',
    'The optimal solution uses search + change + repeat!',
  ],

  tutorial: `This is your final challenge!

You need to refactor this code by renaming a variable.
Use a combination of:
  - Search (/) to find all occurrences
  - Text objects (ciw) to change words
  - The n command to find next
  - The dot command (.) to repeat changes
  - Or use substitute (:s/old/new/g)

Show off everything you've learned!

Multiple solutions exist - find the most efficient one!`,

  optimalMoves: 12, // /oldName, Enter, ciw, newName, Esc, n, ., n, .

  validator: new ExactTextValidator(goalText, 12),

  tags: ['challenge', 'refactoring', 'search', 'change', 'repeat', 'final'],
};

export default level;
