# VimQuest Testing Documentation

## Overview

VimQuest uses a comprehensive testing strategy with unit tests, integration tests, and end-to-end tests to ensure code quality and reliability.

## Test Stack

| Tool | Purpose | Coverage |
|------|---------|----------|
| Vitest | Unit & Integration tests | Core logic, components |
| React Testing Library | Component testing | UI interactions |
| Playwright | E2E tests | User flows |
| @testing-library/jest-dom | DOM matchers | Assertions |

## Running Tests

### Quick Commands

```bash
# Run all unit tests
npm test

# Run tests in watch mode (development)
npm run test:watch

# Run tests with UI (interactive)
npm run test:ui

# Run tests with coverage report
npm run test:coverage

# Run E2E tests
npm run test:e2e

# Run E2E tests in headed mode (see browser)
npm run test:e2e:ui

# Run linting
npm run lint

# Run type checking
npm run type-check
```

### Continuous Integration

```bash
# Run all checks (CI pipeline)
npm run build  # TypeScript compilation
npm run lint   # ESLint checks
npm test       # Unit tests
```

## Test Structure

### Directory Layout

```
vimquest/
├── src/
│   ├── lib/
│   │   ├── scoring/
│   │   │   ├── stars.ts
│   │   │   └── __tests__/
│   │   │       └── stars.test.ts
│   │   └── levels/
│   │       ├── validators/
│   │       │   ├── ExactTextValidator.ts
│   │       │   └── __tests__/
│   │       │       └── ExactTextValidator.test.ts
│   └── test/
│       └── setup.ts           # Vitest global setup
└── e2e/
    ├── basic-flow.spec.ts      # User flow tests
    ├── level-progression.spec.ts
    └── vim-keybindings.spec.ts
```

## Unit Tests

### Writing Unit Tests

**Example: Testing Star Calculation**

```typescript
// src/lib/scoring/__tests__/stars.test.ts
import { describe, it, expect } from 'vitest';
import { calculateStars } from '../stars';

describe('calculateStars', () => {
  it('should return 3 stars for optimal performance', () => {
    const stars = calculateStars(10, 10); // actual = optimal
    expect(stars).toBe(3);
  });

  it('should return 3 stars for 110% of optimal', () => {
    const stars = calculateStars(11, 10); // 110%
    expect(stars).toBe(3);
  });

  it('should return 2 stars for 150% of optimal', () => {
    const stars = calculateStars(15, 10); // 150%
    expect(stars).toBe(2);
  });

  it('should return 1 star for over 150% of optimal', () => {
    const stars = calculateStars(20, 10); // 200%
    expect(stars).toBe(1);
  });
});
```

**Running This Test:**
```bash
npm test -- stars.test.ts
```

### Test Coverage

**Current Coverage:**
- `stars.ts`: 100% (9 tests)
- `ExactTextValidator.ts`: 100% (4 tests)

**Coverage Goals:**
- Unit tests: >80% code coverage
- Critical paths: 100% coverage
- Edge cases: Explicitly tested

**Generate Coverage Report:**
```bash
npm run test:coverage
```

Output shows:
- Statement coverage
- Branch coverage
- Function coverage
- Line coverage

View detailed HTML report:
```bash
open coverage/index.html
```

## Integration Tests

### Component Testing

**Example: Testing VimEditor Component**

```typescript
import { render, screen } from '@testing-library/react';
import { VimEditor } from '../VimEditor';

describe('VimEditor', () => {
  it('should render with initial text', () => {
    const initialText = 'Hello, VIM!';
    render(<VimEditor initialText={initialText} />);

    const editor = screen.getByRole('textbox');
    expect(editor).toHaveTextContent(initialText);
  });

  it('should call onDocumentChange when text changes', async () => {
    const onDocumentChange = vi.fn();
    render(
      <VimEditor
        initialText="test"
        onDocumentChange={onDocumentChange}
      />
    );

    // Simulate text change...
    // (Actual implementation requires CodeMirror interaction)

    expect(onDocumentChange).toHaveBeenCalled();
  });
});
```

### Store Testing

**Example: Testing gameStore**

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { useGameStore } from '../gameStore';

describe('gameStore', () => {
  beforeEach(() => {
    // Reset store before each test
    useGameStore.getState().resetProgress();
  });

  it('should complete a level and save score', () => {
    const store = useGameStore.getState();

    store.completeLevel(1, 3, 10, 30); // level 1, 3 stars, 10 moves, 30s

    const score = store.levelScores[1];
    expect(score.stars).toBe(3);
    expect(score.moves).toBe(10);
    expect(score.completionTime).toBe(30);
  });

  it('should only update score if better than previous', () => {
    const store = useGameStore.getState();

    // First completion: 2 stars
    store.completeLevel(1, 2, 15, 45);
    expect(store.levelScores[1].stars).toBe(2);

    // Second completion: 3 stars (better)
    store.completeLevel(1, 3, 10, 30);
    expect(store.levelScores[1].stars).toBe(3);

    // Third completion: 1 star (worse, shouldn't update)
    store.completeLevel(1, 1, 20, 60);
    expect(store.levelScores[1].stars).toBe(3); // Still 3
  });
});
```

## End-to-End Tests

### Playwright E2E Tests

**Example: Basic User Flow**

```typescript
// e2e/basic-flow.spec.ts
import { test, expect } from '@playwright/test';

test.describe('VimQuest Basic Flow', () => {
  test('should navigate from home to level select to game', async ({ page }) => {
    // 1. Visit home page
    await page.goto('http://localhost:3001/');

    // 2. Verify home page loaded
    await expect(page.locator('h1')).toContainText('VimQuest');

    // 3. Click "Select Level"
    await page.click('text=Select Level');

    // 4. Verify level select page
    await expect(page).toHaveURL('/levels');
    await expect(page.locator('h1')).toContainText('Select Your Challenge');

    // 5. Click Level 1
    await page.click('text=Level 1');

    // 6. Verify game page loaded
    await expect(page).toHaveURL('/game/1');
    await expect(page.locator('text=Basic Navigation')).toBeVisible();
  });

  test('should complete Level 1', async ({ page }) => {
    await page.goto('http://localhost:3001/game/1');

    // Wait for editor to load
    await page.waitForSelector('.cm-editor');

    // Simulate VIM commands (hjkl navigation)
    const editor = page.locator('.cm-editor');
    await editor.click(); // Focus editor

    // Type VIM commands to solve level
    // (Actual keystrokes depend on level goal)
    await editor.press('j'); // Move down
    await editor.press('j');
    await editor.press('l'); // Move right
    // ... etc

    // Verify completion modal appears
    await expect(page.locator('text=Level Complete')).toBeVisible();
  });
});
```

**Running E2E Tests:**

```bash
# Run in headless mode (CI)
npm run test:e2e

# Run with browser UI (debugging)
npm run test:e2e:ui

# Run specific test
npx playwright test e2e/basic-flow.spec.ts
```

### E2E Test Best Practices

1. **Test real user workflows**, not implementation details
2. **Use data-testid** for stable selectors
3. **Wait for elements** before interacting
4. **Mock external dependencies** (if any APIs added later)
5. **Run against production build** to catch build issues

## Testing VIM Behavior

### Challenges

Testing VIM keybindings is complex because:
- CodeMirror handles keyboard events internally
- VIM mode state is encapsulated
- Text transformations depend on editor implementation

### Approach

**Unit Testing:**
```typescript
// Test validation logic, not VIM itself
describe('ExactTextValidator', () => {
  it('should validate when text matches goal', () => {
    const validator = new ExactTextValidator();
    const result = validator.validate(
      'const x = 5;',  // current
      'const x = 5;',  // goal
      10               // moves
    );

    expect(result.isComplete).toBe(true);
  });
});
```

**Integration Testing:**
```typescript
// Test that VimEditor component integrates correctly
describe('VimEditor with validation', () => {
  it('should trigger validation when text changes', () => {
    const onValidate = vi.fn();
    render(
      <VimEditor
        initialText="before"
        goalText="after"
        onValidate={onValidate}
      />
    );

    // ... simulate text change via CodeMirror

    expect(onValidate).toHaveBeenCalled();
  });
});
```

**E2E Testing:**
```typescript
// Test actual VIM commands in real browser
test('VIM dd command should delete line', async ({ page }) => {
  await page.goto('/game/6'); // Level with delete operations

  const editor = page.locator('.cm-editor');
  await editor.click();

  // Execute dd (delete line)
  await editor.press('d');
  await editor.press('d');

  // Verify line was deleted
  const content = await editor.textContent();
  expect(content).not.toContain('line to delete');
});
```

## Test Data

### Mock Level Data

```typescript
// src/test/fixtures/levels.ts
export const mockLevel: Level = {
  id: 999,
  title: 'Test Level',
  description: 'For testing only',
  difficulty: 'beginner',
  initialText: 'initial',
  goalText: 'goal',
  tutorial: 'Test tutorial',
  hints: ['Hint 1', 'Hint 2', 'Hint 3'],
  optimalMoves: 5,
  commands: ['h', 'j', 'k', 'l'],
  validator: new ExactTextValidator(),
};
```

### Mock Store Data

```typescript
// src/test/fixtures/gameState.ts
export const mockGameState: GameProgress = {
  completedLevels: [1, 2, 3],
  levelScores: {
    1: { stars: 3, moves: 8, completionTime: 25, attempts: 1 },
    2: { stars: 2, moves: 15, completionTime: 45, attempts: 2 },
  },
  statistics: {
    totalStars: 5,
    averageStars: 2.5,
    totalMoves: 23,
    totalTime: 70,
    levelsCompleted: 2,
  },
};
```

## Debugging Tests

### Vitest Debugging

```bash
# Run tests in watch mode (re-run on file save)
npm run test:watch

# Run specific test file
npm test -- stars.test.ts

# Run tests matching pattern
npm test -- --grep="calculateStars"

# Run with verbose output
npm test -- --reporter=verbose
```

### Playwright Debugging

```bash
# Run with browser UI visible
npm run test:e2e:ui

# Debug specific test
npx playwright test --debug e2e/basic-flow.spec.ts

# Generate trace for debugging
npx playwright test --trace on
```

**View trace:**
```bash
npx playwright show-trace trace.zip
```

### React Testing Library Debug

```typescript
import { render, screen } from '@testing-library/react';
import { debug } from '@testing-library/react';

test('debug example', () => {
  const { debug } = render(<MyComponent />);

  // Print current DOM
  debug();

  // Or use screen.debug()
  screen.debug();
});
```

## Common Testing Patterns

### 1. Arrange-Act-Assert (AAA)

```typescript
test('should calculate efficiency correctly', () => {
  // Arrange
  const actualMoves = 15;
  const optimalMoves = 10;

  // Act
  const efficiency = calculateEfficiency(actualMoves, optimalMoves);

  // Assert
  expect(efficiency).toBe(150);
});
```

### 2. Test Setup/Teardown

```typescript
describe('gameStore persistence', () => {
  beforeEach(() => {
    // Reset state before each test
    localStorage.clear();
    useGameStore.getState().resetProgress();
  });

  afterEach(() => {
    // Cleanup after each test
    localStorage.clear();
  });

  it('should persist to localStorage', () => {
    // ... test implementation
  });
});
```

### 3. Mocking

```typescript
import { vi } from 'vitest';

test('should call callback on success', () => {
  const mockCallback = vi.fn();

  const validator = new ExactTextValidator();
  validator.onSuccess = mockCallback;

  validator.validate('match', 'match', 10);

  expect(mockCallback).toHaveBeenCalledTimes(1);
});
```

## Test Quality Checklist

Before submitting code, ensure:

- [ ] All existing tests pass (`npm test`)
- [ ] New features have unit tests
- [ ] Critical paths have integration tests
- [ ] User flows have E2E tests
- [ ] Code coverage >80% (check with `npm run test:coverage`)
- [ ] No ESLint errors (`npm run lint`)
- [ ] TypeScript compiles (`npm run build`)
- [ ] Tests are deterministic (no random failures)
- [ ] Tests are independent (can run in any order)
- [ ] Test names describe behavior clearly

## Continuous Integration (CI)

### GitHub Actions Workflow

```yaml
name: CI

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Run linting
        run: npm run lint

      - name: Run type check
        run: npm run build

      - name: Run unit tests
        run: npm test

      - name: Run E2E tests
        run: npm run test:e2e

      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          files: ./coverage/coverage-final.json
```

## Performance Testing

### Load Testing (Future)

For testing editor performance with large files:

```typescript
test('should handle large text efficiently', () => {
  const largeText = 'line\n'.repeat(10000); // 10k lines

  const start = performance.now();
  render(<VimEditor initialText={largeText} />);
  const duration = performance.now() - start;

  expect(duration).toBeLessThan(1000); // Should load in <1s
});
```

## Contributing Tests

### Adding a New Test

1. **Create test file** next to the file you're testing:
   ```
   src/lib/myFeature.ts
   src/lib/__tests__/myFeature.test.ts
   ```

2. **Write descriptive test names**:
   ```typescript
   // ✅ Good
   it('should return 3 stars when moves equal optimal', () => {});

   // ❌ Bad
   it('test stars', () => {});
   ```

3. **Test behavior, not implementation**:
   ```typescript
   // ✅ Good - testing outcome
   expect(calculateStars(10, 10)).toBe(3);

   // ❌ Bad - testing internal details
   expect(calculator.efficiency).toBe(100);
   ```

4. **Run tests** before committing:
   ```bash
   npm test
   ```

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

---

**Questions?** Open an issue or check existing tests for examples!
