/**
 * Calculate stars based on move efficiency
 *
 * 3 stars: optimal or very close (within 10%)
 * 2 stars: reasonable (within 50%)
 * 1 star: completed but inefficient (>50% over optimal)
 */
export function calculateStars(actualMoves: number, optimalMoves: number): 1 | 2 | 3 {
  const efficiency = actualMoves / optimalMoves;

  if (efficiency <= 1.1) {
    return 3; // Within 10% of optimal
  } else if (efficiency <= 1.5) {
    return 2; // Within 50% of optimal
  } else {
    return 1; // Completed but inefficient
  }
}

/**
 * Calculate efficiency rating (0-100)
 */
export function calculateEfficiency(actualMoves: number, optimalMoves: number): number {
  const efficiency = Math.min(1, optimalMoves / actualMoves);
  return Math.round(efficiency * 100);
}

/**
 * Get feedback message based on performance
 */
export function getPerformanceFeedback(
  stars: number,
  moves: number,
  optimal: number
): string {
  if (stars === 3) {
    return `Perfect! You completed it in ${moves} moves (optimal: ${optimal})`;
  } else if (stars === 2) {
    return `Good job! You completed it in ${moves} moves. Optimal is ${optimal}.`;
  } else {
    return `Completed in ${moves} moves. Try to do it more efficiently (optimal: ${optimal})`;
  }
}
