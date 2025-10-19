# VimQuest Usage Guide

## Getting Started

VimQuest is an interactive game that teaches you VIM through hands-on challenges. This guide will walk you through how to use the application.

## First Time Setup

1. **Start the application:**
   ```bash
   npm run dev
   ```

2. **Open your browser** to http://localhost:3001/

3. **Welcome Screen**: You'll see the VimQuest home page with:
   - Your current progress statistics (if any)
   - Feature highlights
   - "Select Level" button to begin

## How to Play

### 1. Selecting a Level

Click **"Select Level"** from the home page to see all available levels.

**Level Grid:**
- **Beginner Levels (1-5)**: Green background - Basic VIM navigation
- **Intermediate Levels (6-10)**: Blue background - Editing and operations
- **Advanced Levels (11-15)**: Purple background - Advanced techniques

**Level States:**
- **Unlocked** (bright): Click to play
- **Locked** (dimmed with lock icon): Complete previous levels to unlock
- **Completed** (with stars): Shows your best score (1-3 stars)

### 2. Playing a Level

When you click a level, you'll see the **Game Screen** with:

#### Top Section - Objective Panel
- **Level name and description**
- **Goal**: What you need to accomplish
- **Tutorial**: Brief explanation of the commands you'll use
- **Optimal Moves**: Target number of moves for 3 stars

#### Left Side - VIM Editor
- **Text Editor**: The main play area with VIM simulation
- **Status Bar** (bottom):
  - Current VIM mode (NORMAL, INSERT, VISUAL)
  - Move counter
  - Hint count

#### Right Side - Help & Stats
- **Current Goal**: Quick reminder of the objective
- **Progressive Hints**: Click to reveal hints if stuck (no penalty!)
- **Statistics**: Moves made, time elapsed

### 3. VIM Basics

If you're new to VIM, here are the essentials:

**Modes:**
- **Normal Mode** (default): Navigate and issue commands
  - Press `Esc` to return to Normal mode from any other mode
- **Insert Mode**: Type text
  - Press `i` to enter Insert mode
- **Visual Mode**: Select text
  - Press `v` to enter Visual mode

**Basic Navigation (Normal Mode):**
- `h` - Move left
- `j` - Move down
- `k` - Move up
- `l` - Move right
- `w` - Move forward one word
- `b` - Move back one word

**Basic Editing:**
- `i` - Enter Insert mode at cursor
- `a` - Enter Insert mode after cursor
- `x` - Delete character under cursor
- `dd` - Delete entire line
- `u` - Undo
- `Ctrl+r` - Redo

### 4. Completing a Level

**Success Criteria:**
- The text in the editor must **exactly match** the goal text
- This includes whitespace, capitalization, everything

**When you succeed:**
- A completion modal appears showing your performance
- **Stars earned** (1-3 based on efficiency):
  - ⭐⭐⭐ **3 Stars**: Used ≤110% of optimal moves (Excellent!)
  - ⭐⭐ **2 Stars**: Used ≤150% of optimal moves (Good!)
  - ⭐ **1 Star**: Completed but used >150% of optimal moves (Keep practicing!)
- **Confetti animation** for 3-star completion
- Your progress is automatically saved

**Options after completion:**
- **Try Again**: Retry the level to improve your score
- **Next Level**: Move to the next challenge (if unlocked)

### 5. Level Progression

**Unlocking System:**
- Level 1 is always unlocked
- Complete a level to unlock the next one
- You can replay any unlocked level to improve your score

**Progress Tracking:**
- Your best score for each level is saved
- Total stars earned displayed on home screen
- Statistics tracked: total moves, average efficiency, levels completed

## VIM Command Reference

### Level 1-5: Navigation Commands

| Command | Description |
|---------|-------------|
| `h`, `j`, `k`, `l` | Move left, down, up, right |
| `w` | Move forward to start of next word |
| `b` | Move backward to start of previous word |
| `e` | Move to end of current/next word |
| `0` | Move to start of line |
| `$` | Move to end of line |
| `gg` | Move to first line of document |
| `G` | Move to last line of document |
| `f{char}` | Find next occurrence of {char} on line |
| `t{char}` | Move to (before) next occurrence of {char} |

### Level 6-10: Editing Commands

| Command | Description |
|---------|-------------|
| `i` | Insert before cursor |
| `a` | Insert after cursor |
| `o` | Insert new line below |
| `O` | Insert new line above |
| `x` | Delete character |
| `dd` | Delete entire line |
| `dw` | Delete word |
| `d$` | Delete to end of line |
| `yy` | Copy (yank) line |
| `p` | Paste after cursor |
| `P` | Paste before cursor |
| `cw` | Change word |
| `cc` | Change entire line |
| `u` | Undo |
| `Ctrl+r` | Redo |

### Level 11-15: Advanced Commands

| Command | Description |
|---------|-------------|
| `v` | Enter visual mode (character) |
| `V` | Enter visual mode (line) |
| `iw` | Inner word (text object) |
| `aw` | Around word (text object) |
| `i"` | Inner quotes |
| `a"` | Around quotes |
| `/{pattern}` | Search forward for pattern |
| `n` | Next search result |
| `N` | Previous search result |
| `:s/old/new/g` | Substitute (replace) |
| `.` | Repeat last change |

## Tips & Strategies

### For Beginners
1. **Start with Level 1** - Don't skip ahead
2. **Read the tutorial** - Each level explains what to do
3. **Use hints freely** - They don't affect your score
4. **Don't worry about stars** - Focus on learning first, optimize later
5. **Practice in Normal mode** - Most VIM power comes from Normal mode commands

### For Optimization
1. **Plan before you act** - Think about the most efficient sequence
2. **Combine commands** - e.g., `3dd` deletes 3 lines at once
3. **Use text objects** - `ciw` (change inner word) is faster than `diwi`
4. **Leverage repetition** - Use `.` to repeat your last change
5. **Master word motions** - `w`, `b`, `e` are faster than `hjkl`

### Common Mistakes
- **Using Insert mode for navigation** - Stay in Normal mode to move around
- **Forgetting to return to Normal mode** - Press `Esc` frequently
- **Using arrow keys** - VIM's power comes from modal editing
- **Making changes one at a time** - Learn to combine motions and operations
- **Not reading the goal carefully** - Make sure you understand what's expected

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Esc` | Return to Normal mode (most important!) |
| `i` | Enter Insert mode |
| `v` | Enter Visual mode |
| `:` | Enter Command-line mode |
| `u` | Undo |
| `Ctrl+r` | Redo |

## Progress & Statistics

**Home Screen displays:**
- **Total Stars**: Your cumulative star count
- **Levels Completed**: X out of 15
- **Average Stars**: Your average performance
- **Total Moves**: Total commands executed across all levels

**Level Select shows:**
- **Star rating** for each completed level
- **Lock status** for levels not yet unlocked
- **Current tier** (Beginner/Intermediate/Advanced)

## Saving & Loading

**Automatic Save:**
- Progress is automatically saved to browser LocalStorage
- No account required
- Data persists across sessions

**What is saved:**
- Levels completed
- Best score per level (stars and moves)
- Total statistics
- Unlocked levels

**Data persistence:**
- Clearing browser data will reset progress
- Each browser has separate progress
- No cloud sync (local only)

## Practice Mode

Want to practice VIM commands without level constraints?

**Options:**
1. **Replay completed levels** - Practice levels you've already beaten
2. **Experiment in any level** - No penalty for using more moves
3. **Use the hints** - Learn the intended solution

## Next Steps

- Start with **Level 1** if you're new to VIM
- Read [Architecture Documentation](./ARCHITECTURE.md) if you want to understand how it works
- Check [Testing Documentation](./TESTING.md) if you want to contribute

## Getting Help

**In-Game Help:**
- Click **"Show Hint"** for progressive help on each level
- Read the **Tutorial** section for command explanations
- Check the **Objective** panel to review your goal

**External Resources:**
- VimQuest focuses on practical VIM skills
- For comprehensive VIM learning, try `:help` in actual VIM
- Online resources: vimcasts.org, vim-adventures.com

---

**Happy VIM Learning!** 🎮

Remember: VIM mastery comes from practice, not memorization. Each level builds on previous skills. Take your time and enjoy the journey!
