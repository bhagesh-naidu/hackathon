import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { base44 } from '@/api/base44Client';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/lib/utils';
import { initializeMockData } from '@/lib/mockData';

import ExamSelector from '@/components/dashboard/onboarding/ExamSelector';
import DatePicker from '@/components/dashboard/onboarding/DataPicker';
import HoursSlider from '@/components/dashboard/onboarding/HoursSlider';
import WeaknessSelector from '@/components/dashboard/onboarding/WeaknessSelector';

const steps = ['exam', 'date', 'hours', 'weakness'];

export default function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    exam_type: '',
    exam_date: '',
    daily_hours: 4,
    weak_subjects: []
  });

  const canProceed = () => {
    switch (currentStep) {
      case 0: return formData.exam_type;
      case 1: return formData.exam_date;
      case 2: return formData.daily_hours >= 1;
      case 3: return true;
      default: return false;
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleComplete = async () => {
    setIsSubmitting(true);
    try {
      await base44.entities.StudyPlan.create({
        ...formData,
        subjects: ['physics', 'chemistry', 'mathematics'],
        onboarding_complete: true,
        current_streak: 0,
        longest_streak: 0,
        total_study_hours: 0
      });

      await base44.entities.Streak.create({
        study_streak: 0,
        quiz_streak: 0,
        challenge_streak: 0,
        formula_streak: 0,
        longest_study_streak: 0,
        longest_quiz_streak: 0
      });
      // Successfully created on backend
      navigate(createPageUrl('Dashboard'));
    } catch (error) {
      // If backend is unavailable (dev), log and continue locally so user can proceed
      console.error('Error creating study plan:', error);
      try {
        // Save the user's input to localStorage
        const userPlan = {
          ...formData,
          subjects: ['physics', 'chemistry', 'mathematics'],
          onboarding_complete: true,
          created_at: new Date().toISOString()
        };
        localStorage.setItem('local_study_plan', JSON.stringify(userPlan));
        
        // Initialize mock data with user's selections
        const mockDailyPlan = {
          date: new Date().toISOString().split('T')[0],
          tasks: [
            {
              topic_id: '1',
              topic_name: 'Mechanics - Laws of Motion',
              subject: 'physics',
              task_type: 'learning',
              estimated_hours: formData.daily_hours * 0.4,
              completed: false
            },
            {
              topic_id: '4',
              topic_name: 'Inorganic Chemistry - Periodic Table',
              subject: 'chemistry',
              task_type: 'practice',
              estimated_hours: formData.daily_hours * 0.3,
              completed: false
            },
            {
              topic_id: '5',
              topic_name: 'Algebra - Quadratic Equations',
              subject: 'mathematics',
              task_type: 'quiz',
              estimated_hours: formData.daily_hours * 0.3,
              completed: false
            }
          ],
          total_planned_hours: formData.daily_hours,
          completed_hours: 0,
          is_completed: false
        };
        localStorage.setItem('local_daily_plan', JSON.stringify(mockDailyPlan));
        
        // Also initialize other mock data
        initializeMockData();
      } catch (e) {
        console.error('Failed to save local data:', e);
      }
      // allow user to proceed even if backend failed
      navigate(createPageUrl('Dashboard'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleWeakSubject = (subject) => {
    setFormData(prev => ({
      ...prev,
      weak_subjects: prev.weak_subjects.includes(subject)
        ? prev.weak_subjects.filter(s => s !== subject)
        : [...prev.weak_subjects, subject]
    }));
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-zinc-100 z-50">
        <motion.div
          className="h-full bg-zinc-900"
          initial={{ width: 0 }}
          animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Step indicators */}
      <div className="pt-8 px-6">
        <div className="max-w-md mx-auto flex justify-center gap-2">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentStep 
                  ? 'w-8 bg-zinc-900' 
                  : index < currentStep 
                    ? 'w-2 bg-zinc-400' 
                    : 'w-2 bg-zinc-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 0 && (
                <ExamSelector
                  selectedExam={formData.exam_type}
                  onSelect={(exam) => setFormData(prev => ({ ...prev, exam_type: exam }))}
                />
              )}
              
              {currentStep === 1 && (
                <DatePicker
                  examDate={formData.exam_date}
                  onSelect={(date) => setFormData(prev => ({ ...prev, exam_date: date }))}
                />
              )}
              
              {currentStep === 2 && (
                <HoursSlider
                  hours={formData.daily_hours}
                  onChange={(hours) => setFormData(prev => ({ ...prev, daily_hours: hours }))}
                />
              )}
              
              {currentStep === 3 && (
                <WeaknessSelector
                  weakSubjects={formData.weak_subjects}
                  onToggle={toggleWeakSubject}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="p-6 border-t border-zinc-100">
        <div className="max-w-md mx-auto flex gap-3">
          {currentStep > 0 && (
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex-1 h-12"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          )}
          
          {currentStep < steps.length - 1 ? (
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="flex-1 h-12 bg-zinc-900 hover:bg-zinc-800"
            >
              Continue
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleComplete}
              disabled={isSubmitting}
              className="flex-1 h-12 bg-zinc-900 hover:bg-zinc-800"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  >
                    <Sparkles className="h-4 w-4" />
                  </motion.div>
                  Creating Your Plan...
                </span>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Start My Journey
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}