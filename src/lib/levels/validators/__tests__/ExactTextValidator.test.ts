import { describe, it, expect } from 'vitest';
import { ExactTextValidator } from '../ExactTextValidator';
import { EditorState } from '@codemirror/state';

describe('ExactTextValidator', () => {
  const goalText = 'Hello World';
  const validator = new ExactTextValidator(goalText, 5);

  it('passes validation when text matches exactly', () => {
    const finalState = EditorState.create({ doc: goalText });
    const result = validator.validate(
      EditorState.create({ doc: '' }),
      finalState,
      []
    );

    expect(result.passed).toBe(true);
  });

  it('fails validation when text does not match', () => {
    const finalState = EditorState.create({ doc: 'Hello' });
    const result = validator.validate(
      EditorState.create({ doc: '' }),
      finalState,
      []
    );

    expect(result.passed).toBe(false);
    expect(result.stars).toBe(0);
  });

  it('calculates stars based on move count', () => {
    const finalState = EditorState.create({ doc: goalText });
    // Create mock commands array
    const commands = Array(5).fill({
      type: 'motion',
      keys: 'w',
      timestamp: Date.now(),
      startPosition: { line: 0, column: 0 },
      endPosition: { line: 0, column: 1 },
      mode: 'normal' as const,
    });

    const result = validator.validate(
      EditorState.create({ doc: '' }),
      finalState,
      commands as any
    );

    expect(result.passed).toBe(true);
    expect(result.stars).toBe(3);
  });

  it('provides diff information for mismatches', () => {
    const finalState = EditorState.create({ doc: 'Hello' });
    const result = validator.validate(
      EditorState.create({ doc: '' }),
      finalState,
      []
    );

    expect(result.issues).toBeDefined();
    expect(result.issues!.length).toBeGreaterThan(0);
  });
});
