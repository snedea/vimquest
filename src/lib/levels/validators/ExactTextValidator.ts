import { LevelValidator, ValidationResult } from '@/types/level';
import { EditorState } from '@codemirror/state';
import { Command } from '@/types/vim';
import { calculateStars, getPerformanceFeedback } from '@/lib/scoring/stars';
import { countMeaningfulMoves } from '@/lib/vim/commandParser';

/**
 * Validates that final text exactly matches goal text
 */
export class ExactTextValidator implements LevelValidator {
  constructor(
    private goalText: string,
    private optimalMoves: number
  ) {}

  validate(
    _initialState: EditorState,
    finalState: EditorState,
    commandHistory: Command[]
  ): ValidationResult {
    const finalText = finalState.doc.toString();
    const passed = finalText === this.goalText;

    if (!passed) {
      return {
        passed: false,
        stars: 0,
        feedback: 'The text does not match the goal. Keep trying!',
        issues: this.findDifferences(finalText, this.goalText),
      };
    }

    const moveCount = countMeaningfulMoves(commandHistory);
    const stars = calculateStars(moveCount, this.optimalMoves);

    return {
      passed: true,
      stars,
      feedback: getPerformanceFeedback(stars, moveCount, this.optimalMoves),
    };
  }

  private findDifferences(actual: string, expected: string): string[] {
    const issues: string[] = [];

    if (actual.length !== expected.length) {
      issues.push(`Length mismatch: got ${actual.length} chars, expected ${expected.length}`);
    }

    // Find first differing character
    for (let i = 0; i < Math.min(actual.length, expected.length); i++) {
      if (actual[i] !== expected[i]) {
        const actualChar = actual[i] === '\n' ? '\\n' : actual[i];
        const expectedChar = expected[i] === '\n' ? '\\n' : expected[i];
        issues.push(
          `First difference at position ${i}: got '${actualChar}', expected '${expectedChar}'`
        );
        break;
      }
    }

    return issues;
  }
}
