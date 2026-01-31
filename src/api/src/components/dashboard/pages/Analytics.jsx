import React from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { format, subDays, differenceInDays } from 'date-fns';
import { 
  TrendingUp, Clock, Target, Trophy,
  Atom, FlaskConical, Calculator, Calendar,
  AlertTriangle, CheckCircle, Flame
} from 'lucide-react';
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

const subjectConfig = {
  physics: { name: 'Physics', icon: Atom, color: '#3b82f6' },
  chemistry: { name: 'Chemistry', icon: FlaskConical, color: '#10b981' },
  mathematics: { name: 'Mathematics', icon: Calculator, color: '#8b5cf6' }
};

const COLORS = ['#3b82f6', '#10b981', '#8b5cf6'];

export default function Analytics() {
  const { data: studyPlans = [] } = useQuery({
    queryKey: ['studyPlans'],
    queryFn: () => base44.entities.StudyPlan.list()
  });

  const { data: topicProgress = [] } = useQuery({
    queryKey: ['topicProgress'],
    queryFn: () => base44.entities.TopicProgress.list()
  });

  const { data: quizAttempts = [] } = useQuery({
    queryKey: ['quizAttempts'],
    queryFn: () => base44.entities.QuizAttempt.list()
  });

  const { data: streaks = [] } = useQuery({
    queryKey: ['streaks'],
    queryFn: () => base44.entities.Streak.list()
  });

  const studyPlan = studyPlans[0];
  const streak = streaks[0];

  // Calculate overall progress
  const subjectStats = {
    physics: { completed: 0, total: 0, inProgress: 0 },
    chemistry: { completed: 0, total: 0, inProgress: 0 },
    mathematics: { completed: 0, total: 0, inProgress: 0 }
  };

  topicProgress.forEach(tp => {
    const subject = tp.subject?.toLowerCase();
    if (subjectStats[subject]) {
      subjectStats[subject].total++;
      if (tp.status === 'completed') {
        subjectStats[subject].completed++;
      } else if (tp.status === 'in_progress' || tp.status === 'learning' || tp.status === 'practicing') {
        subjectStats[subject].inProgress++;
      }
    }
  });

  const totalTopics = Object.values(subjectStats).reduce((acc, s) => acc + s.total, 0);
  const completedTopics = Object.values(subjectStats).reduce((acc, s) => acc + s.completed, 0);
  const overallProgress = totalTopics > 0 ? (completedTopics / totalTopics) * 100 : 0;

  // Quiz performance
  const avgQuizScore = quizAttempts.length > 0
    ? Math.round(quizAttempts.reduce((acc, a) => acc + a.score, 0) / quizAttempts.length)
    : 0;
  const passedQuizzes = quizAttempts.filter(a => a.passed).length;

  // Days left
  const daysLeft = studyPlan?.exam_date 
    ? differenceInDays(new Date(studyPlan.exam_date), new Date())
    : 0;

  // Mock weekly activity data
  const weeklyData = Array.from({ length: 7 }, (_, i) => ({
    day: format(subDays(new Date(), 6 - i), 'EEE'),
    hours: Math.floor(Math.random() * (studyPlan?.daily_hours || 4) + 1),
    target: studyPlan?.daily_hours || 4
  }));

  // Pie chart data for subject distribution
  const pieData = Object.entries(subjectStats)
    .filter(([_, stats]) => stats.total > 0)
    .map(([subject, stats]) => ({
      name: subjectConfig[subject].name,
      value: stats.completed,
      total: stats.total
    }));

  // Weak topics detection
  const weakTopics = topicProgress
    .filter(tp => tp.status !== 'completed' && tp.best_quiz_score !== undefined && tp.best_quiz_score < 70)
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-zinc-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-zinc-900">Analytics</h1>
          <p className="text-zinc-500 mt-1">Track your preparation progress</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-5 border border-zinc-100"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-zinc-900">{Math.round(overallProgress)}%</p>
            <p className="text-sm text-zinc-500">Overall Progress</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl p-5 border border-zinc-100"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                <Target className="h-5 w-5 text-emerald-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-zinc-900">{avgQuizScore}%</p>
            <p className="text-sm text-zinc-500">Avg Quiz Score</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-5 border border-zinc-100"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                <Flame className="h-5 w-5 text-orange-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-zinc-900">{streak?.study_streak || 0}</p>
            <p className="text-sm text-zinc-500">Day Streak</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-2xl p-5 border border-zinc-100"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-purple-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-zinc-900">{daysLeft}</p>
            <p className="text-sm text-zinc-500">Days Left</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weekly Activity Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 bg-white rounded-3xl p-6 border border-zinc-100"
          >
            <h3 className="text-lg font-semibold text-zinc-900 mb-6">Weekly Study Hours</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#18181b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#18181b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" />
                  <XAxis dataKey="day" tick={{ fill: '#71717a', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#71717a', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#18181b', 
                      border: 'none', 
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="hours" 
                    stroke="#18181b" 
                    fillOpacity={1}
                    fill="url(#colorHours)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Subject Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="bg-white rounded-3xl p-6 border border-zinc-100"
          >
            <h3 className="text-lg font-semibold text-zinc-900 mb-6">Subject Completion</h3>
            <div className="h-48 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {Object.entries(subjectStats).map(([subject, stats], index) => {
                const config = subjectConfig[subject];
                const progress = stats.total > 0 ? (stats.completed / stats.total) * 100 : 0;
                
                return (
                  <div key={subject} className="flex items-center gap-3">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: COLORS[index] }}
                    />
                    <span className="text-sm text-zinc-600 flex-1">{config.name}</span>
                    <span className="text-sm font-medium text-zinc-900">
                      {stats.completed}/{stats.total}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Subject Progress Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 bg-white rounded-3xl p-6 border border-zinc-100"
        >
          <h3 className="text-lg font-semibold text-zinc-900 mb-6">Subject Breakdown</h3>
          <div className="space-y-6">
            {Object.entries(subjectStats).map(([subject, stats]) => {
              const config = subjectConfig[subject];
              const Icon = config.icon;
              const progress = stats.total > 0 ? (stats.completed / stats.total) * 100 : 0;

              return (
                <div key={subject} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center",
                        subject === 'physics' && "bg-blue-100",
                        subject === 'chemistry' && "bg-emerald-100",
                        subject === 'mathematics' && "bg-purple-100"
                      )}>
                        <Icon className={cn(
                          "h-5 w-5",
                          subject === 'physics' && "text-blue-600",
                          subject === 'chemistry' && "text-emerald-600",
                          subject === 'mathematics' && "text-purple-600"
                        )} />
                      </div>
                      <div>
                        <h4 className="font-medium text-zinc-900">{config.name}</h4>
                        <p className="text-sm text-zinc-500">
                          {stats.completed} completed • {stats.inProgress} in progress
                        </p>
                      </div>
                    </div>
                    <span className="text-lg font-semibold text-zinc-900">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Weak Topics Alert */}
        {weakTopics.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mt-6 bg-amber-50 rounded-3xl p-6 border border-amber-100"
          >
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              <h3 className="text-lg font-semibold text-amber-900">Topics Needing Attention</h3>
            </div>
            <div className="space-y-3">
              {weakTopics.map((topic, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between bg-white rounded-xl p-3"
                >
                  <div>
                    <h4 className="font-medium text-zinc-900">{topic.topic_name}</h4>
                    <p className="text-sm text-zinc-500 capitalize">{topic.subject}</p>
                  </div>
                  <span className="text-sm text-amber-600 font-medium">
                    {topic.best_quiz_score}% best score
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Quiz Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 bg-white rounded-3xl p-6 border border-zinc-100"
        >
          <h3 className="text-lg font-semibold text-zinc-900 mb-6">Quiz Performance</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-zinc-50 rounded-xl">
              <p className="text-3xl font-bold text-zinc-900">{quizAttempts.length}</p>
              <p className="text-sm text-zinc-500">Total Attempts</p>
            </div>
            <div className="text-center p-4 bg-emerald-50 rounded-xl">
              <p className="text-3xl font-bold text-emerald-600">{passedQuizzes}</p>
              <p className="text-sm text-zinc-500">Passed</p>
            </div>
            <div className="text-center p-4 bg-zinc-50 rounded-xl">
              <p className="text-3xl font-bold text-zinc-900">{avgQuizScore}%</p>
              <p className="text-sm text-zinc-500">Avg Score</p>
            </div>
            <div className="text-center p-4 bg-zinc-50 rounded-xl">
              <p className="text-3xl font-bold text-zinc-900">
                {quizAttempts.length > 0 ? Math.max(...quizAttempts.map(a => a.score)) : 0}%
              </p>
              <p className="text-sm text-zinc-500">Best Score</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}