# VimQuest

An interactive VIM learning game built with React, TypeScript, and CodeMirror 6.

## Features

- 🎮 **15 Interactive Levels**: Progress from beginner to advanced VIM skills
- ⭐ **Star Rating System**: Earn up to 3 stars based on efficiency
- 🏆 **Achievements**: Unlock achievements as you master VIM
- 📊 **Progress Tracking**: Your progress is automatically saved locally
- 🎯 **Real VIM Experience**: Powered by CodeMirror 6 with full VIM emulation
- 💡 **Built-in Hints**: Get help when you need it without breaking immersion

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Running Tests

```bash
# Run unit tests
npm test

# Run unit tests with UI
npm run test:ui

# Run unit tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui
```

## Project Structure

```
vimquest/
├── src/
│   ├── components/        # React components
│   │   ├── VimEditor/    # CodeMirror VIM editor
│   │   └── ui/           # Reusable UI components
│   ├── pages/            # Route pages
│   ├── stores/           # Zustand state management
│   ├── data/             # Level definitions and achievements
│   ├── lib/              # Core game logic
│   │   ├── vim/          # VIM command parsing
│   │   ├── levels/       # Level validation
│   │   ├── scoring/      # Star calculation
│   │   └── utils/        # Utilities
│   └── types/            # TypeScript definitions
├── e2e/                  # Playwright E2E tests
└── public/               # Static assets
```

## How to Play

1. **Start Learning**: Click "Start Learning" on the home page
2. **Read the Goal**: Each level shows you the desired end state
3. **Use VIM Commands**: Transform the text using VIM motions and operations
4. **Complete Efficiently**: Fewer moves = more stars!
5. **Progress**: Move through 15 levels from beginner to advanced

## Level Progression

### Beginner (Levels 1-5)
- Basic navigation (h, j, k, l)
- Word motions (w, b, e)
- Line navigation (0, $, gg, G)
- Character search (f, t)
- Combined motions

### Intermediate (Levels 6-10)
- Delete operations (d + motion)
- Yank and put (copy/paste)
- Change operation (c + motion)
- Visual mode
- Undo/redo

### Advanced (Levels 11-15)
- Text objects (iw, aw, i", a")
- Quote and bracket text objects
- Search and substitute
- Dot command (repeat)
- Master refactoring challenge

## Technologies Used

- **React 18.2** - UI framework
- **TypeScript 5.3** - Type safety
- **CodeMirror 6** - Editor foundation
- **@replit/codemirror-vim** - VIM emulation
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Vitest** - Unit testing
- **Playwright** - E2E testing

## Development

### Code Style

- ESLint for linting
- Prettier for formatting
- TypeScript strict mode enabled

```bash
# Lint code
npm run lint

# Format code
npm run format

# Type check
npm run type-check
```

### State Management

The app uses Zustand with three stores:

- **gameStore**: Persisted progress, statistics, and preferences
- **levelStore**: Current level session (not persisted)
- **uiStore**: UI state like modals and toasts

### Adding New Levels

1. Create a new level file in `src/data/levels/level-XX.ts`
2. Follow the `Level` interface from `src/types/level.ts`
3. Add the level to `src/data/levels/index.ts`
4. Write tests for the level validator

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- Built with [CodeMirror 6](https://codemirror.net/)
- VIM emulation by [@replit/codemirror-vim](https://github.com/replit/codemirror-vim)
- Inspired by [Vim Adventures](https://vim-adventures.com/) and other VIM learning tools
