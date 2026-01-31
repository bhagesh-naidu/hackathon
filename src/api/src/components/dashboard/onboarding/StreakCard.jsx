import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Zap, Star, Trophy } from 'lucide-react';
import { cn } from "@/lib/utils";

const streakTypes = [
  { key: 'study_streak', label: 'Study', icon: Flame, color: 'from-orange-500 to-red-500' },
  { key: 'quiz_streak', label: 'Quiz', icon: Zap, color: 'from-blue-500 to-purple-500' },
  { key: 'challenge_streak', label: 'Challenge', icon: Star, color: 'from-yellow-500 to-orange-500' },
  { key: 'formula_streak', label: 'Formula', icon: Trophy, color: 'from-emerald-500 to-teal-500' }
];

export default function StreakCard({ streakData }) {
  const mainStreak = streakData?.study_streak || 0;

  return (
    <div className="bg-white rounded-3xl border border-zinc-100 p-6">
      <div className="text-center mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="w-24 h-24 mx-auto mb-4 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-500 rounded-full opacity-20 animate-pulse" />
          <div className="absolute inset-2 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
            <Flame className="h-10 w-10 text-white" />
          </div>
        </motion.div>
        
        <h3 className="text-4xl font-bold text-zinc-900">{mainStreak}</h3>
        <p className="text-zinc-500 text-sm">Day Study Streak</p>
        
        {streakData?.longest_study_streak > mainStreak && (
          <p className="text-xs text-zinc-400 mt-1">
            Best: {streakData.longest_study_streak} days
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {streakTypes.slice(1).map((type, index) => {
          const Icon = type.icon;
          const value = streakData?.[type.key] || 0;

          return (
            <motion.div
              key={type.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-50 rounded-xl p-3 text-center"
            >
              <div className={cn(
                "w-8 h-8 mx-auto rounded-lg flex items-center justify-center bg-gradient-to-br mb-2",
                type.color
              )}>
                <Icon className="h-4 w-4 text-white" />
              </div>
              <p className="text-lg font-bold text-zinc-900">{value}</p>
              <p className="text-xs text-zinc-500">{type.label}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}