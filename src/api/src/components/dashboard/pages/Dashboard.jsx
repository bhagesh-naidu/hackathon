import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '@/lib/utils';
import { getMockData } from '@/lib/mockData';
import { format, differenceInDays } from 'date-fns';
import { 
  Target, Calendar, Clock, TrendingUp, 
  Sparkles, ChevronRight, BookOpen, Zap
} from 'lucide-react';
import { Button } from "@/components/ui/button";

import CountdownTimer from '@/components/ui/countdown-timer';
import TodayPlan from '@/components/dashboard/TodayPlan';
import DailyChallenge from '@/components/dashboard/DailyChallenge';
import SubjectProgress from '@/components/dashboard/SubjectProgress';
import StreakCard from '@/components/dashboard/StreakCard';
import PerformanceInsights from '@/components/dashboard/PerformanceInsights';

const examNames = {
  jee_main: 'JEE Main',
  jee_advanced: 'JEE Advanced',
  srmjeee: 'SRMJEEE',
  amrita: 'Amrita Entrance'
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState('');

  const { data: studyPlans = [], isLoading: plansLoading } = useQuery({
    queryKey: ['studyPlans'],
    queryFn: async () => {
      try {
        const result = await base44.entities.StudyPlan.list();
        return result && result.length > 0 ? result : [getMockData('study_plan')];
      } catch (error) {
        // Use mock data if backend fails
        return [getMockData('study_plan')];
      }
    }
  });

  const { data: streaks = [] } = useQuery({
    queryKey: ['streaks'],
    queryFn: async () => {
      try {
        const result = await base44.entities.Streak.list();
        return result && result.length > 0 ? result : [getMockData('streak')];
      } catch (error) {
        return [getMockData('streak')];
      }
    }
  });

  const { data: dailyPlans = [] } = useQuery({
    queryKey: ['dailyPlans'],
    queryFn: async () => {
      try {
        const result = await base44.entities.DailyPlan.filter({ 
          date: format(new Date(), 'yyyy-MM-dd') 
        });
        return result && result.length > 0 ? result : [getMockData('daily_plan')];
      } catch (error) {
        return [getMockData('daily_plan')];
      }
    }
  });

  const { data: topicProgress = [] } = useQuery({
    queryKey: ['topicProgress'],
    queryFn: async () => {
      try {
        const result = await base44.entities.TopicProgress.list();
        return result && result.length > 0 ? result : getMockData('topic_progress') || [];
      } catch (error) {
        return getMockData('topic_progress') || [];
      }
    }
  });

  const { data: quizzes = [] } = useQuery({
    queryKey: ['quizzes'],
    queryFn: async () => {
      try {
        const result = await base44.entities.Quiz.list();
        return result && result.length > 0 ? result : getMockData('quizzes') || [];
      } catch (error) {
        return getMockData('quizzes') || [];
      }
    }
  });

  const { data: quizAttempts = [] } = useQuery({
    queryKey: ['quizAttempts'],
    queryFn: async () => {
      try {
        const result = await base44.entities.QuizAttempt.list();
        return result && result.length > 0 ? result : getMockData('quiz_attempts') || [];
      } catch (error) {
        return getMockData('quiz_attempts') || [];
      }
    }
  });

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  const studyPlan = studyPlans[0];
  const streak = streaks[0];
  const todayPlan = dailyPlans[0];

  // Check if onboarding is needed
  useEffect(() => {
    if (!plansLoading && studyPlans.length === 0) {
      navigate(createPageUrl('Onboarding'));
    }
  }, [plansLoading, studyPlans, navigate]);

  // Calculate subject progress
  const subjectStats = {
    physics: { completed: 0, total: 0 },
    chemistry: { completed: 0, total: 0 },
    mathematics: { completed: 0, total: 0 }
  };

  topicProgress.forEach(tp => {
    const subject = tp.subject?.toLowerCase();
    if (subjectStats[subject]) {
      subjectStats[subject].total++;
      if (tp.status === 'completed') {
        subjectStats[subject].completed++;
      }
    }
  });

  if (plansLoading) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
        >
          <Sparkles className="h-8 w-8 text-zinc-400" />
        </motion.div>
      </div>
    );
  }

  if (!studyPlan) return null;

  const daysLeft = differenceInDays(new Date(studyPlan.exam_date), new Date());

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-zinc-900">
            {greeting}! 👋
          </h1>
          <p className="text-zinc-500 mt-1">
            Let's make today count towards your {examNames[studyPlan.exam_type]} preparation
          </p>
        </motion.div>

        {/* Countdown Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl p-6 md:p-8 border border-zinc-100 mb-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-zinc-500 mb-2">
                <Target className="h-4 w-4" />
                <span className="text-sm font-medium">{examNames[studyPlan.exam_type]}</span>
              </div>
              <h2 className="text-xl font-semibold text-zinc-900 mb-1">
                Time Until Exam
              </h2>
              <p className="text-sm text-zinc-500">
                {format(new Date(studyPlan.exam_date), 'MMMM d, yyyy')}
              </p>
            </div>
            <CountdownTimer targetDate={studyPlan.exam_date} />
          </div>

          {/* Urgency indicator */}
          {daysLeft < 30 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 p-4 bg-red-50 rounded-xl border border-red-100"
            >
              <p className="text-red-700 text-sm font-medium">
                ⚡ {daysLeft} days remaining - Intensive preparation mode recommended
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Today's Plan */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <TodayPlan 
                tasks={todayPlan?.tasks || []}
                onStartTask={(task) => navigate(createPageUrl(`Topic?id=${task.topic_id}`))}
                onCompleteTask={(task) => {}}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <PerformanceInsights 
                topicProgress={topicProgress}
                quizAttempts={quizAttempts}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <SubjectProgress 
                subjects={subjectStats}
                onSubjectClick={(subject) => navigate(createPageUrl(`Subjects?subject=${subject}`))}
              />
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-3"
            >
              <Button
                variant="outline"
                onClick={() => navigate(createPageUrl('Quizzes'))}
                className="h-auto py-4 flex flex-col items-center gap-2 rounded-xl"
              >
                <Target className="h-5 w-5 text-amber-500" />
                <span className="text-sm">Take Quiz</span>
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate(createPageUrl('FormulaGame'))}
                className="h-auto py-4 flex flex-col items-center gap-2 rounded-xl"
              >
                <Sparkles className="h-5 w-5 text-purple-500" />
                <span className="text-sm">Formula Game</span>
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate(createPageUrl('Schedule'))}
                className="h-auto py-4 flex flex-col items-center gap-2 rounded-xl"
              >
                <Calendar className="h-5 w-5 text-blue-500" />
                <span className="text-sm">Schedule</span>
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate(createPageUrl('Analytics'))}
                className="h-auto py-4 flex flex-col items-center gap-2 rounded-xl"
              >
                <TrendingUp className="h-5 w-5 text-emerald-500" />
                <span className="text-sm">Analytics</span>
              </Button>
            </motion.div>
          </div>

          {/* Right Column - Streak & Challenge */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <StreakCard streakData={streak} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <DailyChallenge challenge={todayPlan?.daily_challenge} />
            </motion.div>

            {/* Motivational Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-zinc-100 to-zinc-50 rounded-3xl p-6"
            >
              <p className="text-zinc-600 italic text-sm leading-relaxed">
                "Success is the sum of small efforts, repeated day in and day out."
              </p>
              <p className="text-zinc-400 text-xs mt-2">— Robert Collier</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}