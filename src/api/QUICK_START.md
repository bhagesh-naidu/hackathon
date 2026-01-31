# Quick Reference - Exam Prep App

## ⚡ Quick Start
```bash
cd "c:\VS CODE\hackathon\src\api"
npm run dev
# Visit: http://localhost:5173
```

## 📋 Key Commands
| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Check code quality |
| `npm run lint:fix` | Auto-fix code issues |
| `npm run typecheck` | Check for type errors |
| `npm run preview` | Preview production build |

## 🗂️ Project Structure
```
src/
├── api/                    # Base44 SDK client
├── components/            # React components
│   └── dashboard/         # Main app pages
├── lib/                   # Utility functions & hooks
├── hooks/                 # React hooks
└── pages.config.js        # Route definitions
```

## 🔑 Environment Variables
Required in `.env.local`:
```
VITE_BASE44_APP_ID=your_app_id
VITE_BASE44_APP_BASE_URL=http://localhost:3000
BASE44_LEGACY_SDK_IMPORTS=true
```

## 📄 Main Pages
- **Onboarding** (`/Onboarding`) - Setup wizard
- **Dashboard** (`/Dashboard`) - Home page
- **Subjects** (`/Subjects`) - Topic browser
- **Quizzes** (`/Quizzes`) - Quiz engine
- **Topic** (`/Topic?id=...`) - Learning interface
- **Schedule** (`/Schedule`) - Study planner
- **Analytics** (`/Analytics`) - Progress tracking
- **FormulaGame** (`/FormulaGame`) - Interactive game

## 🎨 UI Components
Located in: `src/components/dashboard/ui/`

45+ components including:
- Button, Card, Input, Select
- Dialog, Drawer, Modal
- Tabs, Accordion, Dropdown
- Progress, Slider, Calendar
- Toast notifications
- And many more!

## 🔌 API Integration
Base44 entities used:
- `StudyPlan` - Study configuration
- `Topic` - Learning content
- `Quiz` - Quiz questions
- `QuizAttempt` - Quiz scores
- `TopicProgress` - Learning progress
- `DailyPlan` - Daily schedule
- `Streak` - Study streak

## 🚀 Deployment Checklist
- [ ] Set environment variables
- [ ] Run `npm run build`
- [ ] Test production build: `npm run preview`
- [ ] Deploy `dist/` folder
- [ ] Configure Base44 production app
- [ ] Test authentication flow
- [ ] Monitor error logs

## 🐛 Troubleshooting
| Issue | Solution |
|-------|----------|
| Port 5173 in use | `npm run dev -- --port 3000` |
| Changes not showing | Hard refresh (Ctrl+Shift+R) |
| Import errors | Check `jsconfig.json` aliases |
| Build fails | Run `npm run lint:fix` then rebuild |
| Auth not working | Verify `.env.local` variables |

## 📚 Key Files
- `vite.config.js` - Build configuration
- `tailwind.config.js` - CSS configuration
- `jsconfig.json` - Path aliases
- `src/App.jsx` - Root component
- `src/main.jsx` - Entry point
- `src/pages.config.js` - Routes

## 🎯 Next Steps
1. Customize theme colors in `tailwind.config.js`
2. Update entity models in Base44 admin
3. Add more quiz questions
4. Implement push notifications
5. Add offline mode support
6. Create admin dashboard

## 📞 Support
Check `SETUP_GUIDE.md` for detailed documentation and troubleshooting.

---
**Status**: ✅ Development Server Running
**Port**: 5173
**Updated**: January 31, 2026
