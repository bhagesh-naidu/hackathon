import React from 'react';
import { motion } from 'framer-motion';
import { Star, Trophy, Target, Flame } from 'lucide-react';
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const challengeIcons = {
  quiz: Target,
  study: Flame,
  formula: Trophy,
  streak: Star
};

export default function DailyChallenge({ challenge }) {
  if (!challenge) {
    return (
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-3xl p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
            <Star className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-semibold">Daily Challenge</h3>
        </div>
        <p className="text-zinc-400 text-sm">Complete today's tasks to unlock challenges</p>
      </div>
    );
  }

  const Icon = challengeIcons[challenge.type] || Star;
  const progress = challenge.target > 0 ? (challenge.progress / challenge.target) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "rounded-3xl p-6 text-white relative overflow-hidden",
        challenge.completed
          ? "bg-gradient-to-br from-emerald-600 to-teal-600"
          : "bg-gradient-to-br from-zinc-900 to-zinc-800"
      )}
    >
      {/* Background decoration */}
      <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/5 rounded-full" />
      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full" />

      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <div className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center",
            challenge.completed ? "bg-white/20" : "bg-white/10"
          )}>
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Daily Challenge</h3>
            {challenge.completed && (
              <span className="text-xs text-white/80">Completed! 🎉</span>
            )}
          </div>
        </div>

        <p className="text-white/90 mb-4">{challenge.description}</p>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-white/60">Progress</span>
            <span className="font-medium">{challenge.progress} / {challenge.target}</span>
          </div>
          <Progress 
            value={progress} 
            className="h-2 bg-white/20"
          />
        </div>

        {challenge.completed && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-4 right-4"
          >
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}