# VimQuest Installation Guide

## Prerequisites

Before installing VimQuest, ensure you have the following installed on your system:

- **Node.js**: Version 18.0 or higher
  - Check version: `node --version`
  - Download from: https://nodejs.org/
- **npm**: Version 9.0 or higher (comes with Node.js)
  - Check version: `npm --version`

## Installation Steps

### 1. Clone or Download the Repository

If you have the repository on GitHub:
```bash
git clone https://github.com/snedea/vimquest.git
cd vimquest
```

If you downloaded a ZIP file:
```bash
unzip vimquest.zip
cd vimquest
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:
- React 18
- TypeScript 5
- CodeMirror 6 with VIM extension
- Vite build tool
- Testing libraries

**Expected output:**
```
added 563 packages, and audited 564 packages in 16s

195 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

### 3. Verify Installation

Run the development server to ensure everything is working:

```bash
npm run dev
```

You should see:
```
  VITE v5.4.20  ready in 135 ms

  ➜  Local:   http://localhost:3001/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

Open your browser to http://localhost:3001/ and you should see the VimQuest home page.

### 4. Build for Production (Optional)

To create an optimized production build:

```bash
npm run build
```

This creates a `dist/` folder with optimized files ready for deployment.

## Troubleshooting

### Issue: "Module not found" errors

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 3001 already in use

**Solution:**
Edit `vite.config.ts` and change the port:
```typescript
server: {
  port: 3002, // or any other available port
  open: true,
}
```

### Issue: TypeScript errors during build

**Solution:**
Ensure you're using Node.js 18+:
```bash
node --version  # Should be v18.x.x or higher
```

If using an older version, update Node.js.

### Issue: Permission errors during npm install

**Solution:**
Don't use sudo with npm. If you encounter permission errors, fix npm permissions:
```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```

Add the export line to your `~/.bashrc` or `~/.zshrc`.

## Testing Your Installation

Run the test suite to ensure everything is working correctly:

```bash
# Run unit tests
npm test

# Run with coverage
npm run test:coverage

# Run linting
npm run lint
```

All tests should pass:
```
✓ src/lib/scoring/__tests__/stars.test.ts  (9 tests) 2ms
✓ src/lib/levels/validators/__tests__/ExactTextValidator.test.ts  (4 tests) 2ms

Test Files  2 passed (2)
     Tests  13 passed (13)
```

## Next Steps

- Read the [Usage Guide](./USAGE.md) to learn how to play
- Check out [Architecture Documentation](./ARCHITECTURE.md) to understand the codebase
- Review [Testing Documentation](./TESTING.md) for contributing

## System Requirements

### Minimum Requirements
- **OS**: macOS 10.15+, Windows 10+, or Linux (Ubuntu 20.04+)
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, or Edge 90+
- **RAM**: 4 GB
- **Disk Space**: 500 MB (for node_modules)

### Recommended Requirements
- **OS**: Latest macOS, Windows 11, or Ubuntu 22.04+
- **Browser**: Latest Chrome or Firefox
- **RAM**: 8 GB or more
- **Disk Space**: 1 GB free

## Support

If you encounter issues not covered in this guide:

1. Check the [GitHub Issues](https://github.com/snedea/vimquest/issues)
2. Review the [FAQ](./FAQ.md)
3. Open a new issue with detailed information about your problem

---

**Installation Complete!** 🎉

You're ready to start learning VIM the fun way. Run `npm run dev` and open http://localhost:3001/ to begin!
