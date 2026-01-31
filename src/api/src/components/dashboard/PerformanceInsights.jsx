import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, AlertCircle, Zap, Target, BookOpen, Award } from 'lucide-react';
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export default function PerformanceInsights({ topicProgress = [], quizAttempts = [] }) {
  // Calculate statistics
  const completedTopics = topicProgress.filter(t => t.status === 'completed').length;
  const inProgressTopics = topicProgress.filter(t => t.status === 'in_progress').length;
  const totalTopics = topicProgress.length || 6;
  
  const overallProgress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  // Calculate quiz statistics
  const avgQuizScore = quizAttempts.length > 0 
    ? Math.round(quizAttempts.reduce((sum, a) => sum + (a.score || 0), 0) / quizAttempts.length)
    : 0;
  
  const passedQuizzes = quizAttempts.filter(a => a.passed).length;
  const totalQuizzes = quizAttempts.length || 0;
  const quizPassRate = totalQuizzes > 0 ? Math.round((passedQuizzes / totalQuizzes) * 100) : 0;

  // Find weak areas
  const weakAreas = topicProgress
    .filter(t => t.status !== 'completed' && t.best_quiz_score < 70)
    .map(t => t.topic_name || 'Topic')
    .slice(0, 3);

  // Calculate study efficiency
  const totalStudyHours = topicProgress.reduce((sum, t) => sum + (t.time_spent_hours || 0), 0);
  const totalTopicsCompleted = completedTopics;
  const hoursPerTopic = totalStudyHours > 0 ? (totalStudyHours / totalTopicsCompleted).toFixed(1) : 0;

  // Learning insights
  const insights = [];
  
  if (overallProgress >= 80) {
    insights.push({ icon: Award, text: 'Excellent progress!', color: 'text-emerald-600' });
  } else if (overallProgress >= 50) {
    insights.push({ icon: TrendingUp, text: 'Keep going!', color: 'text-blue-600' });
  } else {
    insights.push({ icon: Zap, text: 'Increase your pace', color: 'text-orange-600' });
  }

  if (quizPassRate >= 80) {
    insights.push({ icon: Target, text: 'Quiz mastery achieved', color: 'text-emerald-600' });
  } else if (weakAreas.length > 0) {
    insights.push({ icon: AlertCircle, text: `Focus on ${weakAreas[0]}`, color: 'text-amber-600' });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl p-6 shadow-sm border border-zinc-100"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-zinc-900">Performance Insights</h3>
        <TrendingUp className="h-5 w-5 text-blue-600" />
      </div>

      {/* Overall Progress */}
      <div className="space-y-4 mb-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-zinc-700">Overall Progress</span>
            <span className="text-sm font-semibold text-zinc-900">{overallProgress}%</span>
          </div>
          <Progress value={overallProgress} className="h-2" />
        </div>

        {/* Quiz Performance */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-zinc-700">Quiz Pass Rate</span>
            <span className="text-sm font-semibold text-zinc-900">{quizPassRate}%</span>
          </div>
          <Progress value={quizPassRate} className="h-2" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-blue-50 rounded-2xl p-4">
          <p className="text-xs text-blue-600 font-medium mb-1">Completed</p>
          <p className="text-2xl font-bold text-blue-900">{completedTopics}</p>
          <p className="text-xs text-blue-500 mt-1">of {totalTopics} topics</p>
        </div>

        <div className="bg-purple-50 rounded-2xl p-4">
          <p className="text-xs text-purple-600 font-medium mb-1">Avg Score</p>
          <p className="text-2xl font-bold text-purple-900">{avgQuizScore}%</p>
          <p className="text-xs text-purple-500 mt-1">{passedQuizzes} quizzes passed</p>
        </div>

        <div className="bg-emerald-50 rounded-2xl p-4">
          <p className="text-xs text-emerald-600 font-medium mb-1">Study Hours</p>
          <p className="text-2xl font-bold text-emerald-900">{totalStudyHours.toFixed(1)}</p>
          <p className="text-xs text-emerald-500 mt-1">invested</p>
        </div>

        <div className="bg-orange-50 rounded-2xl p-4">
          <p className="text-xs text-orange-600 font-medium mb-1">In Progress</p>
          <p className="text-2xl font-bold text-orange-900">{inProgressTopics}</p>
          <p className="text-xs text-orange-500 mt-1">topics</p>
        </div>
      </div>

      {/* Insights */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-zinc-700 uppercase tracking-wide">Insights</p>
        {insights.map((insight, idx) => {
          const Icon = insight.icon;
          return (
            <div key={idx} className="flex items-center gap-3 p-3 bg-zinc-50 rounded-xl">
              <Icon className={`h-4 w-4 ${insight.color}`} />
              <span className="text-sm text-zinc-700">{insight.text}</span>
            </div>
          );
        })}
      </div>

      {/* Weak Areas */}
      {weakAreas.length > 0 && (
        <div className="mt-6 pt-6 border-t border-zinc-100">
          <p className="text-xs font-semibold text-zinc-700 uppercase tracking-wide mb-3">Areas to Focus</p>
          <div className="space-y-2">
            {weakAreas.map((area, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-amber-50">
                <span className="text-sm text-zinc-700">{area}</span>
                <Badge variant="outline" className="text-amber-700 border-amber-200">Focus</Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="mt-6 pt-6 border-t border-zinc-100">
        <p className="text-xs font-semibold text-zinc-700 uppercase tracking-wide mb-3">Recommendations</p>
        <ul className="space-y-2 text-sm text-zinc-600">
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold mt-0.5">→</span>
            <span>Maintain a consistent study schedule daily</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold mt-0.5">→</span>
            <span>Practice more quizzes on weak topics</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold mt-0.5">→</span>
            <span>Review concepts before taking quizzes</span>
          </li>
        </ul>
      </div>
    </motion.div>
  );
}
