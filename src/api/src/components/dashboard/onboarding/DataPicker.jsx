import React from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, AlertCircle } from 'lucide-react';
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { format, differenceInDays } from 'date-fns';

export default function DatePicker({ examDate, onSelect }) {
  const today = new Date();
  const daysLeft = examDate ? differenceInDays(new Date(examDate), today) : null;
  
  const getUrgencyMessage = () => {
    if (!daysLeft) return null;
    if (daysLeft < 30) return { text: "Intensive preparation needed!", color: "text-red-600" };
    if (daysLeft < 60) return { text: "Focused study mode recommended", color: "text-orange-600" };
    if (daysLeft < 90) return { text: "Good time for structured prep", color: "text-yellow-600" };
    return { text: "Great! You have enough time", color: "text-emerald-600" };
  };

  const urgency = getUrgencyMessage();

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">
          When's Your Exam?
        </h2>
        <p className="text-zinc-500 mt-2">We'll create a personalized schedule based on time left</p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-6 mt-8"
      >
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={`w-full max-w-sm justify-start text-left font-normal h-14 px-4 border-2 ${
                examDate ? 'border-zinc-900' : 'border-zinc-200'
              }`}
            >
              <CalendarIcon className="mr-3 h-5 w-5 text-zinc-500" />
              {examDate ? (
                <span className="text-zinc-900 font-medium">
                  {format(new Date(examDate), "MMMM d, yyyy")}
                </span>
              ) : (
                <span className="text-zinc-400">Select exam date</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="center">
            <Calendar
              mode="single"
              selected={examDate ? new Date(examDate) : undefined}
              onSelect={(date) => onSelect(date ? format(date, 'yyyy-MM-dd') : null)}
              disabled={(date) => date < today}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        {examDate && daysLeft !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-3"
          >
            <div className="bg-zinc-900 text-white rounded-2xl px-8 py-6">
              <span className="text-5xl font-bold">{daysLeft}</span>
              <span className="text-zinc-400 ml-2 text-lg">days left</span>
            </div>
            
            {urgency && (
              <div className={`flex items-center justify-center gap-2 ${urgency.color}`}>
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm font-medium">{urgency.text}</span>
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}