import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Play, CheckCircle, Book, Brain, FileQuestion } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const taskIcons = {
  learn: Book,
  practice: Brain,
  quiz: FileQuestion
};

const taskColors = {
  learn: 'bg-blue-500',
  practice: 'bg-purple-500',
  quiz: 'bg-amber-500'
};

export default function TodayPlan({ tasks = [], onStartTask, onCompleteTask }) {
  const completedCount = tasks.filter(t => t.completed).length;
  const progress = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

  return (
    <div className="bg-white rounded-3xl border border-zinc-100 overflow-hidden">
      <div className="p-6 border-b border-zinc-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-zinc-900">Today's Plan</h3>
            <p className="text-sm text-zinc-500 mt-0.5">
              {completedCount} of {tasks.length} tasks completed
            </p>
          </div>
          <div className="text-2xl font-bold text-zinc-900">
            {Math.round(progress)}%
          </div>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="divide-y divide-zinc-50">
        {tasks.map((task, index) => {
          const Icon = taskIcons[task.type] || Book;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                "p-4 flex items-center gap-4 transition-all",
                task.completed ? "bg-zinc-50/50" : "hover:bg-zinc-50"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                task.completed ? "bg-emerald-100" : taskColors[task.type]
              )}>
                {task.completed ? (
                  <CheckCircle className="h-5 w-5 text-emerald-600" />
                ) : (
                  <Icon className="h-5 w-5 text-white" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <h4 className={cn(
                  "font-medium truncate",
                  task.completed ? "text-zinc-400 line-through" : "text-zinc-900"
                )}>
                  {task.topic_name}
                </h4>
                <div className="flex items-center gap-3 mt-1">
                  <span className={cn(
                    "text-xs capitalize px-2 py-0.5 rounded-full",
                    task.subject === 'physics' && "bg-blue-100 text-blue-700",
                    task.subject === 'chemistry' && "bg-emerald-100 text-emerald-700",
                    task.subject === 'mathematics' && "bg-purple-100 text-purple-700"
                  )}>
                    {task.subject}
                  </span>
                  <span className="text-xs text-zinc-400 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {task.duration_minutes} min
                  </span>
                </div>
              </div>

              {!task.completed ? (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onStartTask(task)}
                  className="shrink-0"
                >
                  <Play className="h-4 w-4" />
                </Button>
              ) : (
                <span className="text-xs text-emerald-600 font-medium">Done</span>
              )}
            </motion.div>
          );
        })}

        {tasks.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-zinc-500">No tasks scheduled for today</p>
          </div>
        )}
      </div>
    </div>
  );
}