import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '@/lib/utils';
import { 
  ArrowLeft, Play, CheckCircle, Clock, Book, Brain,
  FileQuestion, Trophy, Sparkles, ChevronRight
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export default function Topic() {
  const navigate = useNavigate();
  const location = useLocation();
  const urlParams = new URLSearchParams(location.search);
  const topicId = urlParams.get('id');
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState('learn');

  const { data: topics = [] } = useQuery({
    queryKey: ['topics'],
    queryFn: () => base44.entities.Topic.list()
  });

  const { data: topicProgress = [] } = useQuery({
    queryKey: ['topicProgress'],
    queryFn: () => base44.entities.TopicProgress.list()
  });

  const { data: quizzes = [] } = useQuery({
    queryKey: ['quizzes'],
    queryFn: () => base44.entities.Quiz.list()
  });

  const updateProgressMutation = useMutation({
    mutationFn: async ({ id, data }) => {
      if (id) {
        return base44.entities.TopicProgress.update(id, data);
      } else {
        return base44.entities.TopicProgress.create(data);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['topicProgress']);
    }
  });

  const topic = topics.find(t => t.id === topicId);
  const progress = topicProgress.find(tp => tp.topic_id === topicId);
  const topicQuiz = quizzes.find(q => q.topic_id === topicId);

  const handleStartLearning = async () => {
    const data = {
      topic_id: topicId,
      topic_name: topic.name,
      subject: topic.subject,
      status: 'learning',
      learning_completed: false
    };

    if (progress) {
      await updateProgressMutation.mutateAsync({ id: progress.id, data: { status: 'learning' } });
    } else {
      await updateProgressMutation.mutateAsync({ id: null, data });
    }
  };

  const handleCompleteLearning = async () => {
    await updateProgressMutation.mutateAsync({
      id: progress?.id,
      data: {
        learning_completed: true,
        status: 'practicing'
      }
    });
    setActiveTab('practice');
  };

  const handleCompletePractice = async () => {
    await updateProgressMutation.mutateAsync({
      id: progress?.id,
      data: {
        practice_completed: true,
        status: progress?.quiz_passed ? 'completed' : 'in_progress'
      }
    });
    setActiveTab('quiz');
  };

  if (!topic) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <p className="text-zinc-500">Topic not found</p>
      </div>
    );
  }

  const tabs = [
    { id: 'learn', label: 'Learn', icon: Book, completed: progress?.learning_completed },
    { id: 'practice', label: 'Practice', icon: Brain, completed: progress?.practice_completed },
    { id: 'quiz', label: 'Quiz', icon: FileQuestion, completed: progress?.quiz_passed }
  ];

  const getOverallProgress = () => {
    let completed = 0;
    if (progress?.learning_completed) completed++;
    if (progress?.practice_completed) completed++;
    if (progress?.quiz_passed) completed++;
    return (completed / 3) * 100;
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        {/* Topic Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "rounded-3xl p-6 md:p-8 mb-6 text-white",
            topic.subject === 'physics' && "bg-gradient-to-br from-blue-500 to-cyan-500",
            topic.subject === 'chemistry' && "bg-gradient-to-br from-emerald-500 to-green-500",
            topic.subject === 'mathematics' && "bg-gradient-to-br from-purple-500 to-pink-500"
          )}
        >
          <Badge className="bg-white/20 text-white mb-4 capitalize">
            {topic.subject}
          </Badge>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{topic.name}</h1>
          <p className="text-white/80 mb-4">{topic.chapter}</p>
          
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {topic.estimated_hours || 2} hours
            </span>
            <Badge className="bg-white/20">{topic.difficulty}</Badge>
          </div>

          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-white/80">Overall Progress</span>
              <span className="font-medium">{Math.round(getOverallProgress())}%</span>
            </div>
            <Progress value={getOverallProgress()} className="h-2 bg-white/20" />
          </div>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex gap-2 mb-6">
          {tabs.map((tab, index) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex-1 p-4 rounded-xl border-2 transition-all",
                  isActive 
                    ? "border-zinc-900 bg-zinc-900 text-white" 
                    : tab.completed
                      ? "border-emerald-200 bg-emerald-50"
                      : "border-zinc-100 bg-white"
                )}
              >
                <div className="flex items-center justify-center gap-2">
                  {tab.completed ? (
                    <CheckCircle className={cn(
                      "h-5 w-5",
                      isActive ? "text-emerald-400" : "text-emerald-600"
                    )} />
                  ) : (
                    <Icon className="h-5 w-5" />
                  )}
                  <span className="text-sm font-medium">{tab.label}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl border border-zinc-100 overflow-hidden"
        >
          {activeTab === 'learn' && (
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Book className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900">Learning Phase</h3>
                  <p className="text-sm text-zinc-500">Study the concepts thoroughly</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="p-4 bg-zinc-50 rounded-xl">
                  <h4 className="font-medium text-zinc-900 mb-2">Key Concepts</h4>
                  <ul className="space-y-2 text-sm text-zinc-600">
                    <li>• Understand the fundamental principles</li>
                    <li>• Learn important formulas and derivations</li>
                    <li>• Study solved examples</li>
                    <li>• Make notes for quick revision</li>
                  </ul>
                </div>

                <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                  <h4 className="font-medium text-amber-900 mb-2">💡 Pro Tip</h4>
                  <p className="text-sm text-amber-700">
                    Focus on understanding concepts rather than memorizing. 
                    Try to relate topics to real-world applications.
                  </p>
                </div>
              </div>

              {!progress || progress.status === 'locked' ? (
                <Button
                  onClick={handleStartLearning}
                  className="w-full h-12 bg-zinc-900"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Learning
                </Button>
              ) : progress.learning_completed ? (
                <div className="flex items-center justify-center gap-2 text-emerald-600 bg-emerald-50 rounded-xl p-4">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-medium">Learning Completed!</span>
                </div>
              ) : (
                <Button
                  onClick={handleCompleteLearning}
                  className="w-full h-12 bg-emerald-600 hover:bg-emerald-700"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Mark Learning Complete
                </Button>
              )}
            </div>
          )}

          {activeTab === 'practice' && (
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                  <Brain className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900">Practice Phase</h3>
                  <p className="text-sm text-zinc-500">Solve problems to reinforce learning</p>
                </div>
              </div>

              {!progress?.learning_completed ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto bg-zinc-100 rounded-full flex items-center justify-center mb-4">
                    <Book className="h-8 w-8 text-zinc-400" />
                  </div>
                  <p className="text-zinc-500 mb-4">Complete learning phase first</p>
                  <Button variant="outline" onClick={() => setActiveTab('learn')}>
                    Go to Learning
                  </Button>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-8">
                    <div className="p-4 bg-zinc-50 rounded-xl">
                      <h4 className="font-medium text-zinc-900 mb-2">Practice Tasks</h4>
                      <ul className="space-y-2 text-sm text-zinc-600">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-emerald-500" />
                          Solve basic level problems
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-emerald-500" />
                          Attempt moderate difficulty questions
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-emerald-500" />
                          Try previous year questions
                        </li>
                      </ul>
                    </div>
                  </div>

                  {progress.practice_completed ? (
                    <div className="flex items-center justify-center gap-2 text-emerald-600 bg-emerald-50 rounded-xl p-4">
                      <CheckCircle className="h-5 w-5" />
                      <span className="font-medium">Practice Completed!</span>
                    </div>
                  ) : (
                    <Button
                      onClick={handleCompletePractice}
                      className="w-full h-12 bg-emerald-600 hover:bg-emerald-700"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark Practice Complete
                    </Button>
                  )}
                </>
              )}
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                  <FileQuestion className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900">Quiz Phase</h3>
                  <p className="text-sm text-zinc-500">Test your understanding</p>
                </div>
              </div>

              {!progress?.practice_completed ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto bg-zinc-100 rounded-full flex items-center justify-center mb-4">
                    <Brain className="h-8 w-8 text-zinc-400" />
                  </div>
                  <p className="text-zinc-500 mb-4">Complete practice phase first</p>
                  <Button variant="outline" onClick={() => setActiveTab('practice')}>
                    Go to Practice
                  </Button>
                </div>
              ) : progress.quiz_passed ? (
                <div className="text-center py-8">
                  <div className="w-20 h-20 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                    <Trophy className="h-10 w-10 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-zinc-900 mb-2">Topic Mastered! 🎉</h3>
                  <p className="text-zinc-500 mb-2">Best Score: {progress.best_quiz_score}%</p>
                  <p className="text-sm text-zinc-400">You've successfully completed this topic</p>
                </div>
              ) : (
                <>
                  <div className="p-4 bg-zinc-50 rounded-xl mb-6">
                    <p className="text-sm text-zinc-600">
                      You need to score at least <strong>70%</strong> to pass the quiz and complete this topic.
                    </p>
                    {progress?.best_quiz_score > 0 && (
                      <p className="text-sm text-zinc-500 mt-2">
                        Your best attempt: {progress.best_quiz_score}%
                      </p>
                    )}
                  </div>

                  <Button
                    onClick={() => navigate(createPageUrl('Quizzes'))}
                    className="w-full h-12 bg-zinc-900"
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    Take Quiz
                  </Button>
                </>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}