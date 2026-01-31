import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Sun, Moon, Coffee } from 'lucide-react';
import { Slider } from "@/components/ui/slider";

export default function HoursSlider({ hours, onChange }) {
  const getScheduleBreakdown = (h) => {
    if (h <= 2) return { morning: h, afternoon: 0, evening: 0 };
    if (h <= 4) return { morning: 2, afternoon: h - 2, evening: 0 };
    if (h <= 6) return { morning: 2, afternoon: 2, evening: h - 4 };
    return { morning: 3, afternoon: 2, evening: Math.min(h - 5, 3) };
  };

  const schedule = getScheduleBreakdown(hours);

  const getMessage = () => {
    if (hours <= 2) return "Light study mode - focus on key concepts";
    if (hours <= 4) return "Balanced approach - good for working students";
    if (hours <= 6) return "Dedicated preparation - recommended pace";
    if (hours <= 8) return "Intensive mode - ensure rest breaks";
    return "Maximum effort - take care of your health!";
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">
          Daily Study Hours
        </h2>
        <p className="text-zinc-500 mt-2">How many hours can you dedicate each day?</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md mx-auto mt-8 space-y-8"
      >
        <div className="text-center">
          <div className="inline-flex items-center justify-center bg-zinc-900 text-white rounded-2xl px-8 py-4">
            <Clock className="h-6 w-6 mr-3" />
            <span className="text-4xl font-bold">{hours}</span>
            <span className="text-zinc-400 ml-2 text-lg">hrs/day</span>
          </div>
        </div>

        <div className="px-4">
          <Slider
            value={[hours]}
            onValueChange={(value) => onChange(value[0])}
            min={1}
            max={10}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-zinc-400 mt-2">
            <span>1 hr</span>
            <span>10 hrs</span>
          </div>
        </div>

        <p className="text-center text-sm text-zinc-600 font-medium">
          {getMessage()}
        </p>

        <div className="bg-zinc-50 rounded-2xl p-6 space-y-4">
          <h4 className="text-sm font-semibold text-zinc-700 text-center">
            Suggested Daily Schedule
          </h4>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-white rounded-xl">
              <Sun className="h-5 w-5 mx-auto text-amber-500 mb-2" />
              <span className="text-lg font-bold text-zinc-900">{schedule.morning}h</span>
              <p className="text-xs text-zinc-500">Morning</p>
              <p className="text-[10px] text-zinc-400">Hard topics</p>
            </div>
            
            <div className="text-center p-3 bg-white rounded-xl">
              <Coffee className="h-5 w-5 mx-auto text-orange-500 mb-2" />
              <span className="text-lg font-bold text-zinc-900">{schedule.afternoon}h</span>
              <p className="text-xs text-zinc-500">Afternoon</p>
              <p className="text-[10px] text-zinc-400">Practice</p>
            </div>
            
            <div className="text-center p-3 bg-white rounded-xl">
              <Moon className="h-5 w-5 mx-auto text-indigo-500 mb-2" />
              <span className="text-lg font-bold text-zinc-900">{schedule.evening}h</span>
              <p className="text-xs text-zinc-500">Evening</p>
              <p className="text-[10px] text-zinc-400">Revision</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}