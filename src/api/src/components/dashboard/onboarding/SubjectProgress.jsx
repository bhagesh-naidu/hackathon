import React from 'react';
import { motion } from 'framer-motion';
import { Atom, FlaskConical, Calculator, ChevronRight } from 'lucide-react';
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const subjectConfig = {
  physics: {
    name: 'Physics',
    icon: Atom,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    progressColor: 'bg-blue-500'
  },
  chemistry: {
    name: 'Chemistry',
    icon: FlaskConical,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    progressColor: 'bg-emerald-500'
  },
  mathematics: {
    name: 'Mathematics',
    icon: Calculator,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    progressColor: 'bg-purple-500'
  }
};

export default function SubjectProgress({ subjects, onSubjectClick }) {
  return (
    <div className="bg-white rounded-3xl border border-zinc-100 overflow-hidden">
      <div className="p-6 border-b border-zinc-100">
        <h3 className="text-lg font-semibold text-zinc-900">Subject Progress</h3>
        <p className="text-sm text-zinc-500 mt-0.5">Track your mastery in each subject</p>
      </div>

      <div className="divide-y divide-zinc-50">
        {Object.entries(subjects).map(([key, data], index) => {
          const config = subjectConfig[key];
          if (!config) return null;
          
          const Icon = config.icon;
          const progress = data.total > 0 ? (data.completed / data.total) * 100 : 0;

          return (
            <motion.button
              key={key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onSubjectClick(key)}
              className="w-full p-4 flex items-center gap-4 hover:bg-zinc-50 transition-colors text-left"
            >
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center",
                config.bgColor
              )}>
                <Icon className={cn("h-6 w-6", config.color)} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-zinc-900">{config.name}</h4>
                  <span className="text-sm font-semibold text-zinc-700">
                    {Math.round(progress)}%
                  </span>
                </div>
                <Progress value={progress} className="h-1.5" />
                <p className="text-xs text-zinc-500 mt-1.5">
                  {data.completed} of {data.total} topics completed
                </p>
              </div>

              <ChevronRight className="h-5 w-5 text-zinc-300" />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}