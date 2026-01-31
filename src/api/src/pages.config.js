import Onboarding from './components/dashboard/pages/Onboarding';
import Dashboard from './components/dashboard/pages/Dashboard';
import Subjects from './components/dashboard/pages/Subjects';
import Quizzes from './components/dashboard/pages/Quizzes';
import FormulaGame from './components/dashboard/pages/FormulaGame';
import Schedule from './components/dashboard/pages/Schedule';
import Analytics from './components/dashboard/pages/Analytics';
import Topic from './components/dashboard/pages/Topic';
import __Layout from './components/Layout.jsx';

export const PAGES = {
    "Onboarding": Onboarding,
    "Dashboard": Dashboard,
    "Subjects": Subjects,
    "Quizzes": Quizzes,
    "FormulaGame": FormulaGame,
    "Schedule": Schedule,
    "Analytics": Analytics,
    "Topic": Topic,
}

export const pagesConfig = {
    mainPage: "Onboarding",
    Pages: PAGES,
    Layout: __Layout,
};
