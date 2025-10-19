import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `Find the word find in this line.
And find appears here too.
One more find for practice.`;

const goalText = `Find the word search in this line.
And search appears here too.
One more search for practice.`;

const level: Level = {
  id: 13,
  tier: 'advanced',
  title: 'Search and Replace',
  description: 'Learn to search for patterns and replace text',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 0 },
  allowedModes: ['normal', 'insert', 'command'],

  hints: [
    '/ searches forward for a pattern',
    'n goes to next match, N goes to previous',
    'After finding, use ciw to change the word',
    'Or use :%s/find/search/g to replace all at once',
  ],

  tutorial: `Search and navigation:

  /pattern = search forward
  ?pattern = search backward
  n = next match
  N = previous match

Substitute command:
  :s/old/new/ = replace first on line
  :s/old/new/g = replace all on line
  :%s/old/new/g = replace all in file

Your goal: Replace all "find" with "search"
Try: :%s/find/search/g`,

  optimalMoves: 5, // :, %s/find/search/g, Enter

  validator: new ExactTextValidator(goalText, 5),

  tags: ['search', 'replace', 'substitute', 'command'],
};

export default level;
