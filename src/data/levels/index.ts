import { Level } from '@/types/level';
import level01 from './level-01';
import level02 from './level-02';
import level03 from './level-03';
import level04 from './level-04';
import level05 from './level-05';
import level06 from './level-06';
import level07 from './level-07';
import level08 from './level-08';
import level09 from './level-09';
import level10 from './level-10';
import level11 from './level-11';
import level12 from './level-12';
import level13 from './level-13';
import level14 from './level-14';
import level15 from './level-15';

/**
 * Central registry of all levels
 */
export const LEVELS: Record<number, Level> = {
  1: level01,
  2: level02,
  3: level03,
  4: level04,
  5: level05,
  6: level06,
  7: level07,
  8: level08,
  9: level09,
  10: level10,
  11: level11,
  12: level12,
  13: level13,
  14: level14,
  15: level15,
};

/**
 * Get level by ID
 */
export function getLevelById(id: number): Level | null {
  return LEVELS[id] || null;
}

/**
 * Get all levels
 */
export function getAllLevels(): Level[] {
  return Object.values(LEVELS).sort((a, b) => a.id - b.id);
}

/**
 * Get all levels for a tier
 */
export function getLevelsByTier(tier: 'beginner' | 'intermediate' | 'advanced'): Level[] {
  return Object.values(LEVELS).filter((level) => level.tier === tier);
}

/**
 * Get next level ID
 */
export function getNextLevelId(currentId: number): number | null {
  const nextId = currentId + 1;
  return LEVELS[nextId] ? nextId : null;
}

/**
 * Get previous level ID
 */
export function getPreviousLevelId(currentId: number): number | null {
  const prevId = currentId - 1;
  return LEVELS[prevId] ? prevId : null;
}

/**
 * Check if level is unlocked based on progress
 */
export function isLevelUnlocked(levelId: number, completedLevels: number[]): boolean {
  const level = LEVELS[levelId];
  if (!level) return false;

  // Level 1 always unlocked
  if (levelId === 1) return true;

  // Check prerequisites
  if (level.prerequisites) {
    return level.prerequisites.every((prereq) => completedLevels.includes(prereq));
  }

  // Default: previous level must be completed
  return completedLevels.includes(levelId - 1);
}

/**
 * Get total number of levels
 */
export function getTotalLevels(): number {
  return Object.keys(LEVELS).length;
}
