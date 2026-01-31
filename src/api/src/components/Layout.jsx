import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl, cn } from '@/lib/utils';
import { 
  LayoutDashboard, BookOpen, Target, Calendar, 
  BarChart3, Sparkles, Settings, LogOut
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, page: 'Dashboard' },
  { name: 'Subjects', icon: BookOpen, page: 'Subjects' },
  { name: 'Quizzes', icon: Target, page: 'Quizzes' },
  { name: 'Formula Game', icon: Sparkles, page: 'FormulaGame' },
  { name: 'Schedule', icon: Calendar, page: 'Schedule' },
  { name: 'Analytics', icon: BarChart3, page: 'Analytics' },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  // Hide layout for onboarding
  if (currentPageName === 'Onboarding') {
    return <>{children}</>;
  }

  const handleLogout = () => {
    base44.auth.logout();
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Top Navigation */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-zinc-100 z-50">
        <div className="h-full max-w-6xl mx-auto px-4 flex items-center justify-between">
          <Link to={createPageUrl('Dashboard')} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">EP</span>
            </div>
            <span className="font-semibold text-zinc-900 hidden sm:block">ExamPrep</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPageName === item.page;
              
              return (
                <Link
                  key={item.page}
                  to={createPageUrl(item.page)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive 
                      ? "bg-zinc-100 text-zinc-900" 
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <button
            onClick={handleLogout}
            className="p-2 text-zinc-400 hover:text-zinc-600 transition-colors"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-zinc-100 z-50 safe-area-inset-bottom">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = currentPageName === item.page;
            
            return (
              <Link
                key={item.page}
                to={createPageUrl(item.page)}
                className={cn(
                  "flex flex-col items-center gap-1 p-2 rounded-lg min-w-[60px]",
                  isActive ? "text-zinc-900" : "text-zinc-400"
                )}
              >
                <Icon className={cn("h-5 w-5", isActive && "text-zinc-900")} />
                <span className="text-[10px] font-medium">{item.name.split(' ')[0]}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16 pb-20 md:pb-0">
        {children}
      </main>
    </div>
  );
}