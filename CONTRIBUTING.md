# 🤝 Contributing to Greek Rush

Thank you for your interest in contributing to Greek Rush! This document provides guidelines and instructions for contributing.

## Getting Started

1. **Fork the repository**
   - Click the "Fork" button on GitHub
   - Clone your fork locally

2. **Set up development environment**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Greek-Rank.git
   cd Greek-Rank
   npm install
   npm run dev
   ```

3. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Guidelines

### Code Style

- **TypeScript**: Use strong typing, avoid `any`
- **Components**: Functional components with hooks
- **Naming**: PascalCase for components, camelCase for functions
- **Comments**: Add JSDoc comments for complex functions

### File Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components (one per route)
├── data/          # Mock data and constants
├── types/         # TypeScript interfaces
└── utils/         # Helper functions (if needed)
```

### Adding a New Page

1. Create component in `src/pages/YourPage.tsx`
2. Add route in `src/App.tsx`
3. Add navigation link in `src/components/Navigation.tsx`
4. Choose appropriate Greek god/goddess theme

### Adding New Data

Edit `src/data/mockData.ts`:
- Follow existing data structure
- Maintain TypeScript types
- Keep data realistic and appropriate

## Pull Request Process

1. **Update your branch**
   ```bash
   git fetch origin
   git rebase origin/main
   ```

2. **Run checks**
   ```bash
   npm run lint        # Check code style
   npm run build       # Ensure it builds
   ```

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

   Use conventional commits:
   - `feat:` - New feature
   - `fix:` - Bug fix
   - `docs:` - Documentation
   - `style:` - Formatting
   - `refactor:` - Code restructuring
   - `test:` - Adding tests
   - `chore:` - Maintenance

4. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create Pull Request**
   - Go to GitHub
   - Click "New Pull Request"
   - Describe your changes
   - Reference any related issues

## Feature Ideas

Looking for something to work on? Check out these ideas:

### High Priority
- [ ] User authentication system
- [ ] Backend API integration
- [ ] Push notification implementation
- [ ] Mobile responsive improvements
- [ ] Dark mode theme

### Medium Priority
- [ ] UDANCE integration
- [ ] Event calendar view
- [ ] Advanced search and filtering
- [ ] Chapter comparison tool
- [ ] Photo gallery for events

### Nice to Have
- [ ] Betting/prediction system
- [ ] Social sharing features
- [ ] Comments and reactions
- [ ] User badges and achievements
- [ ] Export data to PDF

## Component Development

### Example Component

```typescript
import { useState } from 'react'
import { SomeIcon } from 'lucide-react'

interface YourComponentProps {
  title: string
  onAction?: () => void
}

const YourComponent = ({ title, onAction }: YourComponentProps) => {
  const [state, setState] = useState(false)

  return (
    <div className="greek-card">
      <h2 className="text-2xl font-semibold">{title}</h2>
      {/* Your content */}
    </div>
  )
}

export default YourComponent
```

### Styling Guidelines

- Use Tailwind utility classes
- Follow existing color scheme (purple/gold)
- Use `greek-card`, `greek-btn` for consistency
- Maintain responsive design

## Testing

Currently, the project uses manual testing. Future contributions for automated testing are welcome!

### Manual Testing Checklist
- [ ] Test on Chrome, Firefox, Safari
- [ ] Test mobile responsiveness
- [ ] Test all navigation links
- [ ] Test data filtering/sorting
- [ ] Check console for errors
- [ ] Verify TypeScript compilation

## Documentation

When adding features:
- Update README.md if needed
- Add inline code comments
- Document new props/interfaces
- Update QUICKSTART.md for user-facing features

## Greek Mythology Theme

When adding features, consider the Greek god/goddess theme:

### Current Assignments
- **Athena** (Wisdom) - Chapter information
- **Pheme** (Fame) - News
- **Apollo** (Truth) - Account
- **Zeus** (Power) - Rankings
- **Hermes** (Speed) - Trends

### Available Gods/Goddesses
- **Dionysus** - Parties/events
- **Aphrodite** - Social/dating
- **Ares** - Competition
- **Hades** - Hidden/archived content
- **Poseidon** - IFC (fraternity focus)
- **Hera** - Panhellenic (sorority focus)
- **Demeter** - Growth/recruitment

## Code of Conduct

### Our Standards
- Be respectful and inclusive
- Welcome newcomers
- Accept constructive criticism
- Focus on what's best for the community
- Show empathy

### Unacceptable Behavior
- Harassment or discrimination
- Trolling or insulting comments
- Publishing private information
- Unprofessional conduct

## Questions?

- Open an issue for bugs
- Start a discussion for questions
- Email maintainers for private concerns

## Recognition

Contributors will be:
- Listed in README.md
- Credited in release notes
- Invited to maintainer team (if regular contributor)

---

Thank you for contributing to Greek Rush! 🏛️

*"Together we build something greater than ourselves"*

