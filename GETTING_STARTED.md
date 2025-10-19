# Getting Started with VimQuest

## Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Start Development Server**
```bash
npm run dev
```

The application will open at http://localhost:3000

## First Time Setup

No additional setup required! The app uses localStorage for persistence, so your progress will be automatically saved as you play.

## Playing Your First Level

1. Open http://localhost:3000 in your browser
2. Click "Start Learning" on the home page
3. You'll be taken to Level 1: "Welcome to VIM"
4. Read the tutorial and goal
5. Use VIM commands (h, j, k, l) to navigate
6. Complete the level to earn stars!

## VIM Basics

If you're completely new to VIM, here's what you need to know:

### Modes
- **NORMAL mode**: Navigate and execute commands (default)
- **INSERT mode**: Type text (press `i` to enter, `Esc` to exit)
- **VISUAL mode**: Select text (press `v` to enter)

### Basic Navigation (Level 1)
- `h` - move left
- `j` - move down
- `k` - move up
- `l` - move right

### Start Simple
The first few levels will teach you everything step by step. Don't worry if it feels strange at first - that's normal!

## Development Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build

# Testing
npm test                 # Run unit tests
npm run test:ui          # Run tests with UI
npm run test:coverage    # Run tests with coverage
npm run test:e2e         # Run E2E tests

# Code Quality
npm run lint             # Run ESLint
npm run format           # Format with Prettier
npm run type-check       # TypeScript type checking
```

## Project Structure Overview

```
src/
├── components/       # React components
│   ├── VimEditor/   # Main editor component
│   └── ui/          # Reusable UI components
├── pages/           # Page components (Home, Game, LevelSelect)
├── stores/          # Zustand state management
├── data/            # Level definitions and achievements
├── lib/             # Core game logic
│   ├── vim/         # VIM command utilities
│   ├── levels/      # Level validation
│   └── scoring/     # Star calculation
└── types/           # TypeScript type definitions
```

## Tips for Development

1. **Hot Reload**: Changes to code will automatically reload the browser
2. **State Inspection**: Use React DevTools to inspect Zustand stores
3. **VIM Testing**: The editor uses real VIM keybindings - test thoroughly!
4. **Local Storage**: Clear browser storage to reset progress during testing

## Adding New Levels

1. Create a new file: `src/data/levels/level-XX.ts`
2. Copy the structure from an existing level
3. Define:
   - Initial text (what the user starts with)
   - Goal text (what they need to achieve)
   - Hints (helpful tips)
   - Optimal moves (for star calculation)
4. Add to `src/data/levels/index.ts`
5. Test thoroughly!

## Common Issues

### Editor not responding to VIM commands
- Make sure you're in NORMAL mode (press `Esc`)
- Check the mode indicator at the bottom of the editor
- Refresh the page if the editor seems stuck

### Progress not saving
- Check browser console for localStorage errors
- Make sure you're not in incognito/private mode
- Try clearing cache and reloading

### Tests failing
- Run `npm install` to ensure all dependencies are installed
- Check that ports 3000 (dev) are available
- For E2E tests, ensure the dev server is running

## Resources

- **VIM Documentation**: https://www.vim.org/docs.php
- **CodeMirror 6 Docs**: https://codemirror.net/
- **React Docs**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/docs

## Need Help?

- Check the README.md for detailed documentation
- Look at existing levels for examples
- Read the architecture.md in .context-foundry/ for system design

## Ready to Play?

```bash
npm install
npm run dev
```

Open http://localhost:3000 and start your VIM journey!
