/**
 * Achievement category
 */
export type AchievementCategory =
  | 'progression' // Complete X levels
  | 'efficiency' // Achieve X stars
  | 'mastery' // Perfect specific levels
  | 'exploration'; // Try different commands

/**
 * Achievement rarity
 */
export type AchievementRarity = 'common' | 'rare' | 'epic' | 'legendary';

/**
 * Achievement condition types
 */
export type AchievementCondition =
  | { type: 'levels-completed'; count: number }
  | { type: 'stars-earned'; count: number }
  | { type: 'perfect-level'; levelId: number }
  | { type: 'efficient-master'; averageStars: number }
  | { type: 'command-usage'; command: string; count: number }
  | { type: 'speed-demon'; levelId: number; maxSeconds: number }
  | { type: 'no-hints'; levelRange: [number, number] }
  | { type: 'perfect-streak'; count: number };

/**
 * Achievement definition
 */
export interface Achievement {
  id: string;
  category: AchievementCategory;
  title: string;
  description: string;
  icon: string; // Icon name from lucide-react

  condition: AchievementCondition;

  points: number;
  rarity: AchievementRarity;
  hidden: boolean; // Don't show until unlocked

  unlockedAt?: number; // timestamp when unlocked
}

/**
 * Achievement unlock event
 */
export interface AchievementEvent {
  type: 'level-complete' | 'stars-earned' | 'command-used';
  levelId?: number;
  stars?: number;
  command?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  state: any; // Current game state
}
