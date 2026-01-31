import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '@/lib/utils';
import { 
  Atom, FlaskConical, Calculator, ChevronRight,
  Lock, CheckCircle, Play, Clock, TrendingUp, Zap, BookOpen, Trophy
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const subjectConfig = {
  physics: {
    name: 'Physics',
    icon: Atom,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    gradient: 'from-blue-500 to-cyan-500'
  },
  chemistry: {
    name: 'Chemistry',
    icon: FlaskConical,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    gradient: 'from-emerald-500 to-green-500'
  },
  mathematics: {
    name: 'Mathematics',
    icon: Calculator,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    gradient: 'from-purple-500 to-pink-500'
  }
};

const difficultyColors = {
  easy: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-700',
  hard: 'bg-red-100 text-red-700'
};

export default function Subjects() {
  const navigate = useNavigate();
  const location = useLocation();
  const urlParams = new URLSearchParams(location.search);
  const initialSubject = urlParams.get('subject') || 'physics';
  
  const [activeSubject, setActiveSubject] = useState(initialSubject);
  const [expandedChapter, setExpandedChapter] = useState(null);

  const { data: topics = [] } = useQuery({
    queryKey: ['topics'],
    queryFn: () => base44.entities.Topic.list()
  });

  const { data: topicProgress = [] } = useQuery({
    queryKey: ['topicProgress'],
    queryFn: () => base44.entities.TopicProgress.list()
  });

  // Create a map of progress by topic_id
  const progressMap = {};
  topicProgress.forEach(tp => {
    progressMap[tp.topic_id] = tp;
  });

  // Filter and group topics by subject
  const subjectTopics = topics.filter(t => t.subject === activeSubject);

  // Group by chapter
  const chapters = {};
  subjectTopics.forEach(topic => {
    if (!chapters[topic.chapter]) {
      chapters[topic.chapter] = [];
    }
    chapters[topic.chapter].push(topic);
  });

  const config = subjectConfig[activeSubject];
  const Icon = config?.icon || Atom;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    hover: {
      y: -8,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
      transition: { duration: 0.2 },
    },
  };

  const rotateCardVariants = {
    hidden: { opacity: 0, rotateY: -90 },
    visible: {
      opacity: 1,
      rotateY: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
    hover: {
      rotateY: [0, -5, 0],
      transition: { duration: 0.3 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-blue-50/30 to-purple-50/30">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Subject Tabs with Animation */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex gap-2 mb-8 overflow-x-auto pb-2"
        >
          {Object.entries(subjectConfig).map(([key, cfg], idx) => {
            const SubIcon = cfg.icon;
            const isActive = activeSubject === key;
            
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Button
                  variant={isActive ? "default" : "outline"}
                  onClick={() => setActiveSubject(key)}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-6 shrink-0 transition-all",
                    isActive && "bg-zinc-900 shadow-lg"
                  )}
                >
                  <motion.div
                    animate={isActive ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <SubIcon className="h-4 w-4" />
                  </motion.div>
                  {cfg.name}
                </Button>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Subject Header with Parallax */}
        <motion.div
          key={activeSubject}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={cn(
            "bg-gradient-to-br text-white rounded-3xl p-6 md:p-8 mb-8 relative overflow-hidden",
            config?.gradient
          )}
        >
          {/* Animated Background Elements */}
          <motion.div
            animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-2 right-2 w-32 h-32 bg-white/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -10, 0], y: [0, 10, 0] }}
            transition={{ duration: 10, repeat: Infinity, delay: 1 }}
            className="absolute bottom-2 left-2 w-32 h-32 bg-white/10 rounded-full blur-3xl"
          />

          <div className="relative z-10 flex items-center gap-4">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Icon className="h-8 w-8" />
              </motion.div>
            </motion.div>
            <div>
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-2xl md:text-3xl font-bold"
              >
                {config?.name}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="text-white/80 mt-1"
              >
                {subjectTopics.length} topics • {Object.keys(chapters).length} chapters
              </motion.p>
            </div>
          </div>
        </motion.div>

        {/* Chapters & Topics */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSubject}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {Object.entries(chapters).map(([chapterName, chapterTopics], chapterIndex) => {
              const completedCount = chapterTopics.filter(
                t => progressMap[t.id]?.status === 'completed'
              ).length;
              const inProgressCount = chapterTopics.filter(
                t => progressMap[t.id]?.status === 'in_progress'
              ).length;
              const chapterProgress = (completedCount / chapterTopics.length) * 100;
              const isChapterExpanded = expandedChapter === chapterName;

              return (
                <motion.div
                  key={chapterName}
                  variants={itemVariants}
                  className="bg-white rounded-2xl border border-zinc-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <motion.button
                    onClick={() => setExpandedChapter(isChapterExpanded ? null : chapterName)}
                    className="w-full p-4 border-b border-zinc-100 text-left hover:bg-zinc-50/50 transition-colors"
                    whileHover={{ backgroundColor: "rgba(244, 244, 245, 0.5)" }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <motion.div
                            animate={{ rotate: isChapterExpanded ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-zinc-400"
                          >
                            <ChevronRight className="h-5 w-5" />
                          </motion.div>
                          <h3 className="font-semibold text-zinc-900">{chapterName}</h3>
                        </div>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ delay: chapterIndex * 0.1, duration: 0.8 }}
                          className="flex gap-4 mt-2 ml-7"
                        >
                          <span className="text-sm text-emerald-600 font-medium">
                            ✓ {completedCount} completed
                          </span>
                          {inProgressCount > 0 && (
                            <span className="text-sm text-blue-600 font-medium">
                              ⚡ {inProgressCount} in progress
                            </span>
                          )}
                        </motion.div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-zinc-500 block">
                          {completedCount}/{chapterTopics.length}
                        </span>
                      </div>
                    </div>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: chapterProgress / 100 }}
                      transition={{ delay: chapterIndex * 0.1, duration: 1, ease: "easeOut" }}
                      className="h-1.5 bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full mt-3"
                      style={{ originX: 0 }}
                    />
                  </motion.button>

                  {/* Topics List */}
                  <AnimatePresence>
                    {isChapterExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="divide-y divide-zinc-50"
                      >
                        {chapterTopics.map((topic, topicIndex) => {
                          const progress = progressMap[topic.id];
                          const isCompleted = progress?.status === 'completed';
                          const isLocked = progress?.status === 'locked' || !progress;
                          const isInProgress = progress?.status === 'in_progress';

                          return (
                            <motion.div
                              key={topic.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: topicIndex * 0.05 }}
                              whileHover="hover"
                              variants={cardVariants}
                              className={cn(
                                "p-4 flex items-center gap-4 transition-all cursor-pointer",
                                isCompleted ? "bg-emerald-50/50" : "hover:bg-zinc-50"
                              )}
                            >
                              {/* Icon Animation */}
                              <motion.div
                                className={cn(
                                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 relative",
                                  isCompleted ? "bg-emerald-100" : 
                                  isInProgress ? config?.bgColor :
                                  "bg-zinc-100"
                                )}
                                whileHover={{ scale: 1.15 }}
                              >
                                <motion.div
                                  animate={isCompleted ? { 
                                    scale: [1, 1.2, 1],
                                    rotate: [0, 10, 0]
                                  } : {}}
                                  transition={{ repeat: isCompleted ? Infinity : 0, duration: 2, delay: 0.5 }}
                                >
                                  {isCompleted ? (
                                    <CheckCircle className="h-5 w-5 text-emerald-600" />
                                  ) : isInProgress ? (
                                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }}>
                                      <Zap className={cn("h-5 w-5", config?.color)} />
                                    </motion.div>
                                  ) : isLocked ? (
                                    <Lock className="h-5 w-5 text-zinc-400" />
                                  ) : (
                                    <Play className={cn("h-5 w-5", config?.color)} />
                                  )}
                                </motion.div>
                                
                                {isInProgress && (
                                  <motion.div
                                    animate={{ scale: [1, 1.5, 1] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                    className="absolute inset-0 rounded-xl border-2 border-current opacity-50"
                                  />
                                )}
                              </motion.div>

                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <motion.h4
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  transition={{ delay: 0.1 }}
                                  className={cn(
                                    "font-medium truncate",
                                    isCompleted ? "text-zinc-500" : "text-zinc-900"
                                  )}
                                >
                                  {topic.name}
                                </motion.h4>
                                <motion.div
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  transition={{ delay: 0.15 }}
                                  className="flex items-center gap-2 mt-1 flex-wrap"
                                >
                                  <Badge variant="secondary" className={difficultyColors[topic.difficulty]}>
                                    {topic.difficulty}
                                  </Badge>
                                  <span className="text-xs text-zinc-400 flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {topic.estimated_hours || 2}h
                                  </span>
                                  {topic.pyq_frequency === 'high' && (
                                    <Badge variant="outline" className="text-xs bg-red-50 text-red-700 border-red-200">
                                      <TrendingUp className="h-3 w-3 mr-1" />
                                      High PYQ
                                    </Badge>
                                  )}
                                  {isCompleted && (
                                    <Badge className="bg-emerald-100 text-emerald-700 border-0">
                                      <Trophy className="h-3 w-3 mr-1" />
                                      Mastered
                                    </Badge>
                                  )}
                                </motion.div>
                              </div>

                              {/* Action Button */}
                              <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <Button
                                  size="sm"
                                  variant={isCompleted ? "ghost" : "outline"}
                                  onClick={() => navigate(createPageUrl(`Topic?id=${topic.id}`))}
                                  disabled={isLocked}
                                  className="shrink-0"
                                >
                                  {isCompleted ? "Review" : isInProgress ? "Continue" : "Start"}
                                  <motion.div
                                    animate={{ x: [0, 4, 0] }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                  >
                                    <ChevronRight className="h-4 w-4 ml-1" />
                                  </motion.div>
                                </Button>
                              </motion.div>
                            </motion.div>
                          );
                        })}
                      </motion.div>
                    )}

                    {/* Collapsed Preview */}
                    {!isChapterExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="px-4 py-3 bg-gradient-to-r from-zinc-50 to-transparent flex items-center gap-2 text-sm text-zinc-600"
                      >
                        <motion.div
                          animate={{ x: [0, 2, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <BookOpen className="h-4 w-4" />
                        </motion.div>
                        Click to expand {chapterTopics.length} topics
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}

            {Object.keys(chapters).length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <p className="text-zinc-500">No topics available yet</p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}