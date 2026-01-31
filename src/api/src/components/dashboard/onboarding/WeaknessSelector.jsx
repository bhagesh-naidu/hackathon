import React from 'react';
import { motion } from 'framer-motion';
import { Atom, FlaskConical, Calculator, Check } from 'lucide-react';
import { cn } from "@/lib/utils";

const subjects = [
  {
    id: 'physics',
    name: 'Physics',
    icon: Atom,
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    topics: ['Mechanics', 'Thermodynamics', 'Optics', 'Electromagnetism']
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    icon: FlaskConical,
    color: 'from-emerald-500 to-green-500',
    bgColor: 'bg-emerald-50',
    topics: ['Organic', 'Inorganic', 'Physical Chemistry']
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    icon: Calculator,
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
    topics: ['Calculus', 'Algebra', 'Coordinate Geometry', 'Trigonometry']
  }
];

export default function WeaknessSelector({ weakSubjects, onToggle }) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">
          Identify Your Weak Areas
        </h2>
        <p className="text-zinc-500 mt-2">
          Select subjects you need extra focus on
          <br />
          <span className="text-xs">(We'll allocate more time to these)</span>
        </p>
      </div>

      <div className="space-y-4 mt-8 max-w-md mx-auto">
        {subjects.map((subject, index) => {
          const Icon = subject.icon;
          const isSelected = weakSubjects.includes(subject.id);
          
          return (
            <motion.button
              key={subject.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onToggle(subject.id)}
              className={cn(
                "w-full p-5 rounded-2xl text-left transition-all duration-300",
                "border-2 flex items-center gap-4",
                isSelected 
                  ? "border-zinc-900 bg-zinc-50" 
                  : "border-zinc-100 bg-white hover:border-zinc-200"
              )}
            >
              <div className={cn(
                "w-14 h-14 rounded-xl flex items-center justify-center",
                "bg-gradient-to-br",
                subject.color
              )}>
                <Icon className="h-7 w-7 text-white" />
              </div>
              
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-zinc-900">{subject.name}</h3>
                <p className="text-xs text-zinc-500 mt-1">
                  {subject.topics.join(' • ')}
                </p>
              </div>
              
              <div className={cn(
                "w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all",
                isSelected 
                  ? "bg-zinc-900 border-zinc-900" 
                  : "border-zinc-300"
              )}>
                {isSelected && <Check className="h-4 w-4 text-white" />}
              </div>
            </motion.button>
          );
        })}
      </div>

      <p className="text-center text-sm text-zinc-500 mt-6">
        {weakSubjects.length === 0 
          ? "Select at least one subject, or skip if you're confident in all"
          : `${weakSubjects.length} subject${weakSubjects.length > 1 ? 's' : ''} will receive extra attention`
        }
      </p>
    </div>
  );
}