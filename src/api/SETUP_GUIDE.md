# Exam Prep App - Complete Setup Guide

## Project Overview
This is a fully functional exam preparation application built with React, Vite, TypeScript, and Base44 Backend-as-a-Service. The app provides comprehensive exam preparation tools including:

- **Onboarding**: Setup exam type, date, daily study hours, and weak subjects
- **Dashboard**: Main hub with countdown timer, daily plans, streaks, and progress overview  
- **Subjects**: Browse and study topics organized by subject (Physics, Chemistry, Mathematics)
- **Quizzes**: Take timed quizzes with instant feedback and score tracking
- **Topic Learning**: Multi-tab interface with Learn, Practice, and Quiz modes
- **Schedule**: Weekly and monthly study schedule planning
- **Analytics**: Track progress, quiz performance, and study streaks
- **Formula Game**: Interactive game mode for formula memorization

## Tech Stack
- **Frontend**: React 18 + Vite 6
- **Styling**: Tailwind CSS + Shadcn/ui Components
- **State Management**: TanStack React Query
- **Backend**: Base44 (serverless backend service)
- **Routing**: React Router v6
- **UI Components**: 40+ Radix UI components
- **Icons**: Lucide React
- **Database**: Base44 Entities (StudyPlan, Topic, Quiz, etc.)

## Prerequisites
- Node.js 18+ (tested with Node v24.13.0)
- npm 11+ 
- A Base44 account and app credentials

## Installation & Setup

### 1. Navigate to Project Directory
```bash
cd "c:\VS CODE\hackathon\src\api"
```

### 2. Install Dependencies
Dependencies are already installed (623 packages). If you need to reinstall:
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the project root with:
```
VITE_BASE44_APP_ID=your_app_id_here
VITE_BASE44_APP_BASE_URL=your_backend_url_here
BASE44_LEGACY_SDK_IMPORTS=true
```

These variables are used by:
- `vite.config.js`: Base44 Vite plugin configuration
- `src/api/base44Client.js`: SDK initialization
- `src/lib/app-params.js`: App parameter resolution

### 4. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

Output:
```
  VITE v6.4.1  ready in 870 ms
  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

## Project Structure

```
src/
├── api/
│   └── base44Client.js          # Base44 SDK initialization
├── components/
│   ├── dashboard/
│   │   ├── pages/               # Main page components
│   │   │   ├── Onboarding.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Subjects.jsx
│   │   │   ├── Quizzes.jsx
│   │   │   ├── Topic.jsx
│   │   │   ├── Schedule.jsx
│   │   │   ├── Analytics.jsx
│   │   │   └── FormulaGame.jsx
│   │   ├── onboarding/          # Onboarding flow components
│   │   ├── ui/                  # Shadcn/ui components (45+ components)
│   │   ├── CountdownTimer.jsx
│   │   ├── TodayPlan.jsx
│   │   ├── DailyChallenge.jsx
│   │   ├── SubjectProgress.jsx
│   │   └── StreakCard.jsx
│   ├── Layout.jsx               # Main app layout with navigation
│   ├── app.jsx                  # Root component with routing
│   └── utils/                   # Utility functions
├── lib/
│   ├── AuthContext.jsx          # Authentication context
│   ├── NavigationTracker.jsx    # Page navigation tracking
│   ├── PageNotFound.jsx         # 404 error page
│   ├── query-client.js          # React Query configuration
│   ├── app-params.js            # Environment variable handling
│   ├── use-mobile.jsx           # Responsive design hook
│   └── utils.js                 # Utility functions (cn, createPageUrl)
├── hooks/
│   └── use-mobile.jsx           # Mobile detection hook
├── pages.config.js              # Page routing configuration
├── main.jsx                     # Application entry point
├── App.jsx                      # Main app component
└── index.css                    # Global styles with Tailwind

Config Files:
├── vite.config.js               # Vite configuration with Base44 plugin
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── jsconfig.json                # JavaScript path aliases (@/ -> src/)
├── components.json              # Shadcn/ui configuration
├── eslint.config.js             # ESLint configuration
├── package.json                 # Dependencies and scripts
├── .env.local                   # Local environment variables
└── index.html                   # HTML entry point
```

## Available Scripts

### Development
```bash
npm run dev          # Start development server with HMR
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint checks
npm run lint:fix     # Fix ESLint issues automatically
npm run typecheck    # TypeScript type checking
```

## Features Implemented

### ✅ Complete Features
- [x] Authentication via Base44
- [x] User onboarding flow (exam type, date, hours, weak subjects)
- [x] Dashboard with countdown timer and daily plans
- [x] Subject management (Physics, Chemistry, Mathematics)
- [x] Topic learning interface with 3 modes (Learn, Practice, Quiz)
- [x] Quiz engine with timed questions and scoring
- [x] Progress tracking and analytics
- [x] Weekly/monthly schedule planner
- [x] Responsive mobile-first design
- [x] Dark mode ready (color variables configured)
- [x] Error boundaries and fallback pages
- [x] Navigation tracking and logging

### 🎨 UI Components
- Buttons, Cards, Inputs, Selectors
- Progress bars and rings
- Modals/Dialogs and Drawers
- Tabs, Accordions, Collapsibles
- Forms with validation
- Navigation menus
- Tooltips and hover cards
- Alerts and notifications (Toast)
- Data tables and pagination
- Carousels and calendars

## Database Entities

The app uses the following Base44 entities:

- **StudyPlan**: User's overall study plan (exam, date, daily hours)
- **Topic**: Learning topics organized by subject and chapter
- **Quiz**: Quiz questions and settings
- **QuizAttempt**: User's quiz submission and score
- **TopicProgress**: Tracking of topic learning progress
- **DailyPlan**: Daily study schedule
- **Streak**: User's study streak counter

## Authentication

The app uses Base44's built-in authentication:

1. **Public App Mode**: Accessible without auth (requires setting public access)
2. **Protected Mode**: Requires user registration and login
3. **Auth Context**: Manages auth state across the app
4. **Automatic Redirect**: Unauthorized users are redirected to Base44 login

Auth setup in `src/lib/AuthContext.jsx`:
```jsx
// Checks app public settings
// Validates user token
// Redirects to login if needed
// Handles user not registered error
```

## Styling & Design

### Color Scheme
- Primary: Dark zinc (`--primary: 0 0% 9%`)
- Background: White (`--background: 0 0% 100%`)
- Accent colors for subjects:
  - Physics: Blue (`from-blue-500 to-cyan-500`)
  - Chemistry: Emerald (`from-emerald-500 to-green-500`)
  - Mathematics: Purple (`from-purple-500 to-pink-500`)

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px (md), 1024px (lg)
- Bottom navigation on mobile
- Desktop sidebar navigation
- Touch-friendly interactive elements

## Running the Application

### Quick Start
```bash
cd "c:\VS CODE\hackathon\src\api"
npm run dev
```

Then open: `http://localhost:5173`

### Troubleshooting

**Port Already in Use:**
```bash
npm run dev -- --port 3000
```

**Clear Cache:**
```bash
rm -r node_modules .vite
npm install
npm run dev
```

**Build Issues:**
```bash
npm run lint:fix      # Fix code style issues
npm run typecheck     # Check for type errors
```

**Import Errors:**
Ensure the `jsconfig.json` path aliases are correct:
```json
{
  "paths": {
    "@/*": ["./src/*"]
  }
}
```

## Deployment

### Build for Production
```bash
npm run build
```

Output: `dist/` folder ready for deployment

### Deploy to Vercel/Netlify
1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set environment variables:
   - `VITE_BASE44_APP_ID`
   - `VITE_BASE44_APP_BASE_URL`
4. Deploy with default build settings

### Environment Variables for Production
```env
VITE_BASE44_APP_ID=production_app_id
VITE_BASE44_APP_BASE_URL=production_backend_url
```

## Performance Optimizations

- ✅ React Query caching for API requests
- ✅ Code splitting with React Router
- ✅ Lazy loading of routes
- ✅ Optimized bundle with Vite
- ✅ CSS pruning with Tailwind
- ✅ Image optimization ready

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 12+, Chrome Android)

## Troubleshooting Common Issues

### HMR (Hot Module Replacement) Issues
If changes don't reflect in the browser:
1. Hard refresh the page (Ctrl+Shift+R)
2. Clear browser cache
3. Restart dev server

### Base44 Connection Issues
Check that:
1. `.env.local` is set correctly
2. Network proxy is enabled: "Proxy enabled: /api -> http://localhost:3000"
3. Base44 app is properly configured

### Component Not Found Errors
Verify:
1. Component files exist in correct directory
2. Import paths use `@/` alias correctly
3. File names match component names (case-sensitive)

## License
Proprietary - Ascend Exam Prep

## Support
For issues or questions, contact the development team.

---

**Last Updated**: January 31, 2026
**Dev Server Status**: ✅ Running on http://localhost:5173
