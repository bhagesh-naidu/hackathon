import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target, Award, BookOpen } from 'lucide-react';
import { cn } from "@/lib/utils";

const exams = [
  {
    id: 'jee_main',
    name: 'JEE Main',
    description: 'National level engineering entrance',
    icon: Target,
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    color: 'from-blue-500 to-indigo-600'
  },
  {
    id: 'jee_advanced',
    name: 'JEE Advanced',
    description: 'For IIT admissions',
    icon: Award,
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    color: 'from-purple-500 to-pink-600'
  },
  {
    id: 'srmjeee',
    name: 'SRMJEEE',
    description: 'SRM University entrance',
    icon: GraduationCap,
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Aptitude'],
    color: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'amrita',
    name: 'Amrita Entrance',
    description: 'Amrita University admission',
    icon: BookOpen,
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    color: 'from-orange-500 to-red-600'
  }
];

export default function ExamSelector({ selectedExam, onSelect }) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">
          Choose Your Exam
        </h2>
        <p className="text-zinc-500 mt-2">Select the competitive exam you're preparing for</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        {exams.map((exam, index) => {
          const Icon = exam.icon;
          const isSelected = selectedExam === exam.id;
          
          return (
            <motion.button
              key={exam.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onSelect(exam.id)}
              className={cn(
                "relative p-6 rounded-2xl text-left transition-all duration-300",
                "border-2 bg-white",
                isSelected 
                  ? "border-zinc-900 shadow-lg" 
                  : "border-zinc-100 hover:border-zinc-300 hover:shadow-md"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                "bg-gradient-to-br",
                exam.color
              )}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              
              <h3 className="text-lg font-semibold text-zinc-900">{exam.name}</h3>
              <p className="text-sm text-zinc-500 mt-1">{exam.description}</p>
              
              <div className="flex flex-wrap gap-2 mt-4">
                {exam.subjects.map(subject => (
                  <span 
                    key={subject}
                    className="px-2 py-1 bg-zinc-100 text-zinc-600 text-xs rounded-full"
                  >
                    {subject}
                  </span>
                ))}
              </div>
              
              {isSelected && (
                <motion.div
                  layoutId="selected-indicator"
                  className="absolute top-4 right-4 w-6 h-6 bg-zinc-900 rounded-full flex items-center justify-center"
                >
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}