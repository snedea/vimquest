import { Level } from '@/types/level';
import { ExactTextValidator } from '@/lib/levels/validators/ExactTextValidator';

const initialText = `Line one with some text
Line two with more text
Line three with extra text
Line four with final text`;

const goalText = initialText;

const level: Level = {
  id: 5,
  tier: 'beginner',
  title: 'Combined Motions',
  description: 'Combine all the motions you learned: hjkl, w/b/e, 0/$, f/t',

  initialText,
  goalText,

  cursorStart: { line: 0, column: 0 },
  allowedModes: ['normal'],

  hints: [
    'Combine different motion commands',
    'Use w to jump between words',
    'Use f to find specific characters',
    'Use 0 and $ to jump to line boundaries',
  ],

  tutorial: `Now combine everything you've learned!

Use the most efficient motion for each situation:
  - hjkl for small adjustments
  - w/b/e for word jumps
  - 0/$ for line boundaries
  - f/t for character search

Navigate to different parts of the text efficiently.`,

  optimalMoves: 10,

  validator: new ExactTextValidator(goalText, 10),

  tags: ['motions', 'combined', 'practice'],
};

export default level;
