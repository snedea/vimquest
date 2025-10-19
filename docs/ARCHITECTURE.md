# VimQuest Architecture Documentation

## Overview

VimQuest is a React-based single-page application (SPA) that teaches VIM through interactive challenges. This document describes the technical architecture, design decisions, and implementation details.

## Technology Stack

### Core Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI framework |
| TypeScript | 5.0+ | Type-safe JavaScript |
| Vite | 5.4+ | Build tool and dev server |
| CodeMirror | 6.x | VIM editor simulation |
| @replit/codemirror-vim | 6.x | VIM keybindings for CodeMirror |
| Zustand | 4.4+ | State management |
| React Router | 6.x | Client-side routing |
| Tailwind CSS | 3.4+ | Styling |
| Framer Motion | 10.x | Animations |
| Vitest | 1.0+ | Unit testing |
| Playwright | 1.40+ | E2E testing |

### Why These Technologies?

**React 18**
- Industry-standard UI library
- Excellent TypeScript support
- Large ecosystem
- Concurrent rendering for smooth UX

**TypeScript**
- Type safety prevents bugs
- Better IDE autocomplete
- Self-documenting code
- Catches errors at compile time

**CodeMirror 6 + VIM Extension**
- Mature, battle-tested VIM emulation
- Accurate VIM behavior (not a simplified clone)
- Extensible architecture
- Active maintenance

**Zustand**
- Simpler than Redux
- Built-in persistence middleware
- Excellent TypeScript support
- Minimal boilerplate

**Vite**
- Fast development server (HMR in <100ms)
- Optimized production builds
- Native ES modules
- Simple configuration

## Project Structure

```
vimquest/
├── public/                     # Static assets
├── src/
│   ├── components/            # React components
│   │   ├── ui/               # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Modal.tsx
│   │   └── VimEditor/        # VIM editor components
│   │       ├── VimEditor.tsx
│   │       └── StatusBar.tsx
│   ├── pages/                # Route pages
│   │   ├── Home.tsx          # Landing page
│   │   ├── LevelSelect.tsx   # Level selection grid
│   │   └── Game.tsx          # Main gameplay screen
│   ├── stores/               # Zustand state stores
│   │   ├── gameStore.ts      # Game progress & stats
│   │   ├── levelStore.ts     # Current level session
│   │   └── uiStore.ts        # UI state (modals, toasts)
│   ├── data/                 # Static data
│   │   ├── levels/           # Level definitions (1-15)
│   │   └── achievements.ts   # Achievement definitions
│   ├── lib/                  # Core logic
│   │   ├── vim/              # VIM command parsing
│   │   ├── levels/           # Level validation
│   │   ├── scoring/          # Star calculation
│   │   └── utils/            # Helpers
│   ├── types/                # TypeScript type definitions
│   │   ├── vim.ts
│   │   ├── level.ts
│   │   ├── game.ts
│   │   └── achievement.ts
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles
├── e2e/                      # End-to-end tests
├── docs/                     # Documentation
├── .context-foundry/         # Build artifacts and reports
└── [config files]            # TypeScript, Vite, ESLint, etc.
```

## Architecture Patterns

### 1. Component Architecture

**Atomic Design Principles:**
- **Atoms**: Button, Card, Modal (reusable UI primitives)
- **Molecules**: StatusBar, CompletionModal (composed UI elements)
- **Organisms**: VimEditor, ObjectivePanel (complex features)
- **Pages**: Home, LevelSelect, Game (routes)

**Component Responsibilities:**
- **Presentational Components**: Receive props, render UI, no business logic
- **Container Components**: Connect to stores, handle logic, pass data to presentational components
- **Custom Hooks**: Reusable stateful logic (future enhancement)

### 2. State Management Architecture

**Three-Store Pattern:**

1. **gameStore** (Persistent)
   - User progress (completed levels, scores)
   - Statistics (total stars, moves, time)
   - Preferences (theme, sound)
   - Persisted to LocalStorage

2. **levelStore** (Session)
   - Current level state
   - Move counter, timer
   - Command history
   - Current text content
   - NOT persisted (resets on navigation)

3. **uiStore** (Ephemeral)
   - Modal visibility
   - Toast notifications
   - Loading states
   - NOT persisted

**Why Separate Stores?**
- **Performance**: Fine-grained subscriptions reduce re-renders
- **Clarity**: Each store has a single responsibility
- **Persistence**: Only gameStore needs LocalStorage
- **Testing**: Easier to test isolated stores

### 3. Data Flow Architecture

```
User Keystroke
      ↓
CodeMirror VIM Extension
      ↓
Document Change Event
      ↓
VimEditor Component (captures text & commands)
      ↓
levelStore.updateCurrentText()
      ↓
Game Page (useEffect watches currentText)
      ↓
Level Validator (compares current vs goal)
      ↓
Star Calculator (calculates efficiency)
      ↓
gameStore.completeLevel() [if successful]
      ↓
LocalStorage (via Zustand persist middleware)
      ↓
Completion Modal (shows results)
```

### 4. VIM Integration Architecture

**CodeMirror 6 Integration:**

```typescript
// VimEditor.tsx
const editorRef = useRef<EditorView | null>(null);

useEffect(() => {
  const extensions = [
    vim(),                    // Enable VIM mode
    EditorView.updateListener.of((update) => {
      // Track document changes
      if (update.docChanged) {
        onDocumentChange(update.state.doc.toString());
      }
    }),
    // ... other extensions
  ];

  const view = new EditorView({
    doc: initialText,
    extensions,
    parent: editorElement,
  });

  editorRef.current = view;

  return () => view.destroy();
}, [initialText]);
```

**VIM Mode Tracking:**
- Polling interval (100ms) checks VIM state
- Updates UI mode indicator (NORMAL/INSERT/VISUAL)
- Could be optimized with event-based detection (future enhancement)

**Command Tracking:**
- Document changes tracked via updateListener
- Commands inferred from changes (simplified approach)
- Full keystroke-level tracking would require deeper CodeMirror integration

## Core Systems

### 1. Level System

**Level Definition Format:**
```typescript
interface Level {
  id: number;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  initialText: string;      // Starting editor content
  goalText: string;         // Expected final content
  tutorial: string;         // Command explanation
  hints: string[];          // Progressive hints (3 levels)
  optimalMoves: number;     // Target for 3 stars
  commands: string[];       // Commands used in this level
  validator: LevelValidator; // Validation logic
}
```

**Level Progression:**
- Sequential unlocking (level N unlocks N+1)
- Level 1 always unlocked
- Replay any unlocked level to improve score
- Best score saved per level

**Level Tiers:**
- **Beginner (1-5)**: Navigation fundamentals
- **Intermediate (6-10)**: Editing operations
- **Advanced (11-15)**: Advanced techniques

### 2. Validation System

**ExactTextValidator:**
```typescript
class ExactTextValidator implements LevelValidator {
  validate(currentText: string, goalText: string, moveCount: number): ValidationResult {
    const isComplete = currentText === goalText;

    if (!isComplete) {
      return {
        isComplete: false,
        feedback: this.generateDiff(currentText, goalText),
      };
    }

    const stars = calculateStars(moveCount, level.optimalMoves);

    return {
      isComplete: true,
      stars,
      moves: moveCount,
      feedback: getPerformanceFeedback(stars),
    };
  }
}
```

**Future Validators:**
- PatternValidator (regex-based)
- FunctionalValidator (semantic equivalence)
- CustomValidator (level-specific logic)

### 3. Scoring System

**Star Calculation Algorithm:**
```typescript
function calculateStars(actualMoves: number, optimalMoves: number): 1 | 2 | 3 {
  const efficiency = actualMoves / optimalMoves;

  if (efficiency <= 1.10) return 3;  // ≤110% of optimal
  if (efficiency <= 1.50) return 2;  // ≤150% of optimal
  return 1;                          // >150% of optimal
}
```

**Efficiency Calculation:**
```typescript
const efficiency = (actualMoves / optimalMoves) * 100;
// 100% = optimal, 110% = 3 stars, 150% = 2 stars, >150% = 1 star
```

**Performance Feedback:**
- 3 stars: "Perfect! VIM mastery!"
- 2 stars: "Great job! You're getting efficient!"
- 1 star: "Good effort! Try to use fewer moves next time."

### 4. Achievement System

**Achievement Structure:**
```typescript
interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'progression' | 'efficiency' | 'mastery';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  icon: string;
  condition: (progress: GameProgress) => boolean;
}
```

**Achievement Categories:**
- **Progression**: Complete X levels, unlock all levels
- **Efficiency**: Get 3 stars on all levels, perfect score
- **Mastery**: Speed runs, no hints used, specific techniques

**Achievement Tracking:**
- Checked after each level completion
- Stored in gameStore.achievements
- Displayed on Dashboard and Level Select

### 5. Persistence System

**LocalStorage Schema:**
```typescript
interface PersistedGameState {
  version: number;               // Schema version for migrations
  completedLevels: number[];     // [1, 2, 3, ...]
  levelScores: Record<number, LevelScore>;  // { 1: {...}, 2: {...} }
  statistics: GameStatistics;
  preferences: GamePreferences;
  achievements: string[];        // ['first_level', 'perfect_5', ...]
}
```

**Storage Key:** `vimquest-storage`

**Persistence Strategy:**
- Zustand persist middleware auto-saves on state changes
- Debounced writes (don't save on every keystroke)
- Graceful degradation if LocalStorage unavailable
- Version-controlled schema for future migrations

**Data Migration:**
```typescript
const gameStore = create<GameState>()(
  persist(
    (set, get) => ({ /* ... */ }),
    {
      name: 'vimquest-storage',
      version: 1,
      migrate: (persistedState: any, version: number) => {
        if (version < 1) {
          // Migration logic for v0 → v1
        }
        return persistedState;
      },
    }
  )
);
```

## Design Decisions

### 1. Why CodeMirror 6 over Custom VIM Implementation?

**Pros of CodeMirror:**
- ✅ Accurate VIM emulation (years of development)
- ✅ Handles edge cases and VIM quirks
- ✅ Maintained by the Replit team
- ✅ Saves 6-12 months of development time

**Cons:**
- ❌ Larger bundle size (~500 KB)
- ❌ Less control over VIM state
- ❌ Polling needed for mode detection

**Decision:** Use CodeMirror. Accuracy and developer time savings outweigh bundle size concerns.

### 2. Why Zustand over Redux?

**Comparison:**

| Feature | Zustand | Redux |
|---------|---------|-------|
| Boilerplate | Minimal | High |
| TypeScript | Excellent | Good |
| DevTools | Yes | Yes |
| Middleware | Built-in persist | Separate libraries |
| Learning curve | Low | High |
| Bundle size | ~1 KB | ~10 KB |

**Decision:** Zustand. Simpler API, less boilerplate, built-in persistence.

### 3. Why 15 Levels for MVP (not 50)?

**Reasoning:**
- **Quality over quantity**: 15 well-designed levels > 50 mediocre ones
- **Faster time to market**: Can ship MVP in 10-12 weeks
- **Iterative development**: Gather feedback before building more
- **Content creation**: Level design is time-intensive
- **Scope management**: Reduce risk of scope creep

**Expansion Strategy:**
- MVP: 15 levels (beginner through advanced basics)
- V2: Add 15 more (advanced techniques)
- V3: Add final 20 (mastery and edge cases)

### 4. Why Client-Side Only (No Backend)?

**Pros:**
- ✅ Simple deployment (static hosting)
- ✅ No server costs
- ✅ Works offline (PWA-ready)
- ✅ Privacy (no data collected)
- ✅ Faster development

**Cons:**
- ❌ No global leaderboards
- ❌ No cloud sync
- ❌ No user accounts

**Decision:** Client-side only for MVP. Backend can be added later for leaderboards/sync.

## Performance Optimizations

### 1. Code Splitting

**Vite Configuration:**
```typescript
build: {
  rollupOptions: {
    output: {
      manualChunks: {
        'vendor-react': ['react', 'react-dom', 'react-router-dom'],
        'vendor-codemirror': ['@codemirror/state', '@codemirror/view', '@replit/codemirror-vim'],
        'vendor-ui': ['framer-motion', 'lucide-react', 'canvas-confetti'],
      },
    },
  },
}
```

**Result:**
- React bundle: ~160 KB
- CodeMirror bundle: ~500 KB
- App code: ~40 KB
- UI libraries: ~15 KB

**Benefits:**
- Parallel downloads
- Better caching (vendor chunks rarely change)
- Faster initial load

### 2. Lazy Loading (Future)

**Opportunities:**
- Lazy load levels (only load active level data)
- Lazy load CodeMirror (defer until Game page)
- Lazy load Framer Motion (defer until animations needed)

**Implementation:**
```typescript
const GamePage = lazy(() => import('./pages/Game'));
const LevelSelectPage = lazy(() => import('./pages/LevelSelect'));
```

### 3. Render Optimization

**Current:**
- Zustand selectors minimize re-renders
- React.memo not yet applied (low component count)

**Future:**
- Wrap expensive components in React.memo
- Use useMemo for expensive calculations
- useCallback for stable function references

## Testing Strategy

### 1. Unit Tests

**Coverage:** Core business logic

**Test Files:**
- `stars.test.ts` - Star calculation algorithm
- `ExactTextValidator.test.ts` - Level validation
- `commandParser.test.ts` - VIM command parsing (future)
- `gameStore.test.ts` - State management (future)

**Tools:**
- Vitest (fast, Vite-native)
- React Testing Library (component testing)

### 2. Integration Tests

**Coverage:** Component interactions

**Future Tests:**
- VimEditor + levelStore integration
- Game page level completion flow
- LocalStorage persistence

### 3. E2E Tests

**Coverage:** User flows

**Test Files:**
- `basic-flow.spec.ts` - Home → Level Select → Game
- `level-progression.spec.ts` - Complete level, unlock next
- `vim-keybindings.spec.ts` - VIM commands work correctly

**Tools:**
- Playwright (cross-browser)
- Headless Chrome for CI/CD

### 4. Test Pyramid

```
      /\
     /E2\    10% - E2E tests (slow, high confidence)
    /----\
   / INT  \  30% - Integration tests (medium speed)
  /--------\
 /   UNIT   \ 60% - Unit tests (fast, low-level)
/____________\
```

## Security Considerations

### 1. XSS Prevention

**Approach:**
- React escapes output by default
- No `dangerouslySetInnerHTML` used
- User input (editor content) never rendered as HTML

### 2. LocalStorage Safety

**Approach:**
- Only store game progress (no sensitive data)
- Validate data on read (handle corrupted storage)
- Never execute code from LocalStorage

### 3. CSP Headers (Future)

**For production deployment:**
```html
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  style-src 'self' 'unsafe-inline';
```

## Deployment Architecture

### Development
```
npm run dev → Vite Dev Server (HMR) → localhost:3001
```

### Production
```
npm run build → Vite Build → dist/ folder → Static Hosting
```

**Hosting Options:**
- Vercel (recommended - zero config)
- Netlify (easy deployment)
- GitHub Pages (free, but requires workflow)
- Cloudflare Pages (fast CDN)
- AWS S3 + CloudFront

**Build Output:**
- Minified JS/CSS
- Tree-shaken dependencies
- Optimized assets (gzip ~230 KB total)

## Future Enhancements

### Short-term
1. Add error boundaries for graceful error handling
2. Improve VIM mode detection (event-based, not polling)
3. Add more unit tests (target 80% coverage)
4. Fix React Hook exhaustive-deps warnings

### Medium-term
1. Add remaining 35 levels (expand to 50)
2. Implement all achievement checking
3. Add Dashboard page with detailed stats
4. Add Settings page (theme, keybindings)
5. PWA support (offline mode, install prompt)

### Long-term
1. Backend for leaderboards (Node.js + PostgreSQL)
2. User accounts and cloud sync
3. Social features (share progress, challenges)
4. Custom level editor (community content)
5. Mobile-friendly version (touch controls)

---

## Contributing

See [TESTING.md](./TESTING.md) for how to run tests and contribute code.

## References

- [CodeMirror 6 Documentation](https://codemirror.net/docs/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [VIM Documentation](https://www.vim.org/docs.php)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

---

**Architecture Version:** 1.0
**Last Updated:** 2025-10-18
