import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { format, addDays, startOfWeek, eachDayOfInterval, isSameDay, isToday } from 'date-fns';
import { 
  Calendar, ChevronLeft, ChevronRight, Clock,
  CheckCircle, Circle, Book, Brain, FileQuestion
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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

export default function Schedule() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('week'); // week or month

  const { data: studyPlans = [] } = useQuery({
    queryKey: ['studyPlans'],
    queryFn: () => base44.entities.StudyPlan.list()
  });

  const { data: dailyPlans = [] } = useQuery({
    queryKey: ['dailyPlans'],
    queryFn: () => base44.entities.DailyPlan.list()
  });

  const studyPlan = studyPlans[0];
  const dailyHours = studyPlan?.daily_hours || 4;

  // Generate week days
  const weekStart = startOfWeek(selectedDate, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({
    start: weekStart,
    end: addDays(weekStart, 6)
  });

  // Get plan for selected date
  const selectedDateStr = format(selectedDate, 'yyyy-MM-dd');
  const selectedPlan = dailyPlans.find(p => p.date === selectedDateStr);

  const navigateWeek = (direction) => {
    setSelectedDate(prev => addDays(prev, direction * 7));
  };

  // Calculate completion stats for a date
  const getDateStats = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const plan = dailyPlans.find(p => p.date === dateStr);
    if (!plan || !plan.tasks) return null;
    
    const completed = plan.tasks.filter(t => t.completed).length;
    const total = plan.tasks.length;
    return { completed, total, percentage: total > 0 ? (completed / total) * 100 : 0 };
  };

  return (
    <div className="min-h-screen bg-zinc-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-zinc-900">Schedule</h1>
            <p className="text-zinc-500 mt-1">
              Plan your {dailyHours} hours/day effectively
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigateWeek(-1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              onClick={() => setSelectedDate(new Date())}
            >
              Today
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigateWeek(1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>

        {/* Week View */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl border border-zinc-100 overflow-hidden mb-6"
        >
          <div className="p-4 border-b border-zinc-100">
            <h3 className="font-semibold text-zinc-900">
              {format(weekStart, 'MMMM yyyy')}
            </h3>
          </div>
          
          <div className="grid grid-cols-7">
            {weekDays.map((day, index) => {
              const isSelected = isSameDay(day, selectedDate);
              const stats = getDateStats(day);
              const dayIsToday = isToday(day);
              
              return (
                <button
                  key={index}
                  onClick={() => setSelectedDate(day)}
                  className={cn(
                    "p-4 text-center border-r last:border-r-0 border-zinc-100 transition-all",
                    isSelected && "bg-zinc-900",
                    !isSelected && "hover:bg-zinc-50"
                  )}
                >
                  <p className={cn(
                    "text-xs font-medium mb-1",
                    isSelected ? "text-zinc-400" : "text-zinc-500"
                  )}>
                    {format(day, 'EEE')}
                  </p>
                  <p className={cn(
                    "text-lg font-semibold mb-2",
                    isSelected ? "text-white" : dayIsToday ? "text-blue-600" : "text-zinc-900"
                  )}>
                    {format(day, 'd')}
                  </p>
                  
                  {stats && (
                    <div className="flex justify-center gap-0.5">
                      {Array.from({ length: Math.min(stats.total, 5) }).map((_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "w-1.5 h-1.5 rounded-full",
                            i < (stats.completed / stats.total * 5)
                              ? isSelected ? "bg-emerald-400" : "bg-emerald-500"
                              : isSelected ? "bg-zinc-600" : "bg-zinc-200"
                          )}
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Selected Day Details */}
        <motion.div
          key={selectedDateStr}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl border border-zinc-100 overflow-hidden"
        >
          <div className="p-6 border-b border-zinc-100">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-zinc-900">
                  {format(selectedDate, 'EEEE, MMMM d')}
                </h3>
                {isToday(selectedDate) && (
                  <Badge className="mt-2 bg-blue-100 text-blue-700">Today</Badge>
                )}
              </div>
              {selectedPlan && (
                <div className="text-right">
                  <p className="text-2xl font-bold text-zinc-900">
                    {selectedPlan.tasks?.filter(t => t.completed).length || 0}
                    <span className="text-zinc-400 text-lg">/{selectedPlan.tasks?.length || 0}</span>
                  </p>
                  <p className="text-xs text-zinc-500">tasks completed</p>
                </div>
              )}
            </div>
          </div>

          {selectedPlan?.tasks && selectedPlan.tasks.length > 0 ? (
            <div className="divide-y divide-zinc-50">
              {selectedPlan.tasks.map((task, index) => {
                const Icon = taskIcons[task.type] || Book;
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={cn(
                      "p-4 flex items-center gap-4",
                      task.completed && "bg-emerald-50/50"
                    )}
                  >
                    <div className="text-sm text-zinc-400 w-16 shrink-0">
                      {task.time_slot || `${8 + index}:00`}
                    </div>
                    
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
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
                      <div className="flex items-center gap-2 mt-1">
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

                    {task.completed ? (
                      <span className="text-xs text-emerald-600 font-medium">Done</span>
                    ) : (
                      <Circle className="h-5 w-5 text-zinc-300" />
                    )}
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center">
              <Calendar className="h-12 w-12 text-zinc-200 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-zinc-900 mb-2">No Tasks Scheduled</h3>
              <p className="text-zinc-500 text-sm">
                {isToday(selectedDate) 
                  ? "Your daily plan will be generated soon"
                  : "Tasks will appear as your exam date approaches"}
              </p>
            </div>
          )}
        </motion.div>

        {/* Study Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-gradient-to-br from-zinc-100 to-zinc-50 rounded-2xl p-6"
        >
          <h4 className="font-semibold text-zinc-900 mb-3">💡 Study Tips</h4>
          <ul className="space-y-2 text-sm text-zinc-600">
            <li>• Study hard topics in the morning when your mind is fresh</li>
            <li>• Take 15-minute breaks after every 50 minutes of study</li>
            <li>• Review yesterday's topics for 10 minutes before starting new ones</li>
            <li>• Complete quizzes to solidify your understanding</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}