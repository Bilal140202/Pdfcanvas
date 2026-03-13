# Contributing to NoteCanvas

Thank you for your interest in contributing to NoteCanvas! 🎉

## Code of Conduct

Be respectful, inclusive, and constructive. We're building tools that help people, so let's treat each other well.

## How to Contribute

### Reporting Bugs
1. Check if the bug has already been reported in [Issues](https://github.com/Bilal140202/Pdfcanvas/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Browser/device information

### Suggesting Features
1. Check existing feature requests first
2. Create an issue describing:
   - The problem it solves
   - Proposed solution
   - Alternative approaches considered
   - Why it fits NoteCanvas's mission

### Code Contributions

#### Setup Development Environment
```bash
# Clone the repo
git clone https://github.com/Bilal140202/Pdfcanvas.git
cd Pdfcanvas/notecanvas

# Install dependencies
pnpm install

# Run development server
pnpm dev
```

#### Making Changes
1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Test thoroughly
5. Commit with clear messages: `git commit -m "Add: feature description"`
6. Push to your fork: `git push origin feature/your-feature-name`
7. Create a Pull Request

#### Code Style
- Use TypeScript
- Follow existing code patterns
- Write clear, descriptive variable names
- Comment complex logic
- Keep functions small and focused

#### Testing
- Test on Chrome, Firefox, Safari, Edge
- Test on mobile devices
- Verify offline functionality
- Check dark mode
- Ensure accessibility

### Documentation
- Update README.md if needed
- Add JSDoc comments for new functions
- Update FEATURES.md for new features
- Keep documentation clear and concise

## Development Guidelines

### Commit Messages
```
Add: new feature
Fix: bug description
Update: existing feature improvement
Docs: documentation changes
Style: formatting, missing semicolons, etc.
Refactor: code restructuring
Test: adding tests
Chore: maintenance tasks
```

### Pull Request Process
1. Update documentation
2. Add yourself to CONTRIBUTORS.md
3. Link related issues
4. Describe changes clearly
5. Wait for review
6. Address feedback
7. Celebrate when merged! 🎉

## Architecture Guidelines

### Key Principles
1. **Privacy-First**: No data collection, local storage only
2. **Performance**: <10ms drawing latency
3. **Accessibility**: Keyboard navigation, screen reader support
4. **Simplicity**: Clean code, clear APIs
5. **Free Forever**: No paywalls, no ads

### File Structure
```
src/
├── app/          # Next.js pages
├── components/   # React components
├── lib/          # Core logic
├── store/        # State management
└── types/        # TypeScript types
```

## Questions?

- Open a [Discussion](https://github.com/Bilal140202/Pdfcanvas/discussions)
- Join our Discord (coming soon)
- Email: [support email]

## Recognition

Contributors get:
- Name in CONTRIBUTORS.md
- Mentioned in release notes
- Our eternal gratitude! 💙

---

**Remember**: Every contribution, no matter how small, makes NoteCanvas better for everyone. Thank you! 🚀