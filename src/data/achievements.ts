import { Achievement } from '@/types/achievement';

/**
 * All achievement definitions
 */
export const ACHIEVEMENTS: Achievement[] = [
  // Progression achievements
  {
    id: 'first-steps',
    category: 'progression',
    title: 'First Steps',
    description: 'Complete your first level',
    icon: 'Footprints',
    condition: { type: 'levels-completed', count: 1 },
    points: 10,
    rarity: 'common',
    hidden: false,
  },
  {
    id: 'novice-vimmer',
    category: 'progression',
    title: 'Novice Vimmer',
    description: 'Complete 5 levels',
    icon: 'Award',
    condition: { type: 'levels-completed', count: 5 },
    points: 25,
    rarity: 'common',
    hidden: false,
  },
  {
    id: 'intermediate-user',
    category: 'progression',
    title: 'Intermediate User',
    description: 'Complete 10 levels',
    icon: 'TrendingUp',
    condition: { type: 'levels-completed', count: 10 },
    points: 50,
    rarity: 'rare',
    hidden: false,
  },
  {
    id: 'vim-master',
    category: 'progression',
    title: 'VIM Master',
    description: 'Complete all 15 levels',
    icon: 'Crown',
    condition: { type: 'levels-completed', count: 15 },
    points: 100,
    rarity: 'epic',
    hidden: false,
  },

  // Efficiency achievements
  {
    id: 'star-collector',
    category: 'efficiency',
    title: 'Star Collector',
    description: 'Earn 10 stars total',
    icon: 'Star',
    condition: { type: 'stars-earned', count: 10 },
    points: 20,
    rarity: 'common',
    hidden: false,
  },
  {
    id: 'efficiency-expert',
    category: 'efficiency',
    title: 'Efficiency Expert',
    description: 'Maintain 2.5+ average stars per level',
    icon: 'Zap',
    condition: { type: 'efficient-master', averageStars: 2.5 },
    points: 75,
    rarity: 'epic',
    hidden: false,
  },
  {
    id: 'perfectionist',
    category: 'efficiency',
    title: 'Perfectionist',
    description: 'Earn 3 stars on 10 different levels',
    icon: 'Target',
    condition: { type: 'stars-earned', count: 30 },
    points: 100,
    rarity: 'legendary',
    hidden: false,
  },

  // Mastery achievements
  {
    id: 'motion-master',
    category: 'mastery',
    title: 'Motion Master',
    description: 'Get 3 stars on Level 5 (Combined Motions)',
    icon: 'Move',
    condition: { type: 'perfect-level', levelId: 5 },
    points: 30,
    rarity: 'rare',
    hidden: false,
  },
  {
    id: 'operator-expert',
    category: 'mastery',
    title: 'Operator Expert',
    description: 'Get 3 stars on Level 6 (Delete Operations)',
    icon: 'Scissors',
    condition: { type: 'perfect-level', levelId: 6 },
    points: 30,
    rarity: 'rare',
    hidden: false,
  },
  {
    id: 'text-object-ninja',
    category: 'mastery',
    title: 'Text Object Ninja',
    description: 'Get 3 stars on Level 11 (Text Objects)',
    icon: 'Box',
    condition: { type: 'perfect-level', levelId: 11 },
    points: 50,
    rarity: 'epic',
    hidden: false,
  },
  {
    id: 'refactoring-pro',
    category: 'mastery',
    title: 'Refactoring Pro',
    description: 'Get 3 stars on Level 15 (Master Challenge)',
    icon: 'Code',
    condition: { type: 'perfect-level', levelId: 15 },
    points: 100,
    rarity: 'legendary',
    hidden: false,
  },

  // Speed achievements
  {
    id: 'speed-demon',
    category: 'mastery',
    title: 'Speed Demon',
    description: 'Complete Level 1 in under 10 seconds',
    icon: 'Rocket',
    condition: { type: 'speed-demon', levelId: 1, maxSeconds: 10 },
    points: 50,
    rarity: 'epic',
    hidden: true,
  },

  // Special achievements
  {
    id: 'no-hints-beginner',
    category: 'mastery',
    title: 'Self-Taught',
    description: 'Complete levels 1-5 without viewing hints',
    icon: 'Brain',
    condition: { type: 'no-hints', levelRange: [1, 5] },
    points: 50,
    rarity: 'epic',
    hidden: true,
  },
  {
    id: 'perfect-streak',
    category: 'mastery',
    title: 'Perfect Streak',
    description: 'Get 3 stars on 5 levels in a row',
    icon: 'Flame',
    condition: { type: 'perfect-streak', count: 5 },
    points: 75,
    rarity: 'legendary',
    hidden: true,
  },
];

/**
 * Get achievement by ID
 */
export function getAchievementById(id: string): Achievement | undefined {
  return ACHIEVEMENTS.find((a) => a.id === id);
}

/**
 * Get achievements by category
 */
export function getAchievementsByCategory(
  category: Achievement['category']
): Achievement[] {
  return ACHIEVEMENTS.filter((a) => a.category === category);
}

/**
 * Get visible achievements (not hidden or already unlocked)
 */
export function getVisibleAchievements(unlockedIds: string[]): Achievement[] {
  return ACHIEVEMENTS.filter((a) => !a.hidden || unlockedIds.includes(a.id));
}
