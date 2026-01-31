import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '@/lib/utils';
import { getMockData } from '@/lib/mockData';
import { generateHint, generateStudyTips, analyzePerformance } from '@/lib/aiService';
import { 
  Target, Clock, CheckCircle, XCircle, Trophy,
  Play, Atom, FlaskConical, Calculator, Zap, Sparkles, 
  ArrowLeft, Award, Lightbulb, Flame, TrendingUp, BookMarked, MessageSquare, ChevronRight
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const subjectIcons = {
  physics: Atom,
  chemistry: FlaskConical,
  mathematics: Calculator
};

const subjectColors = {
  physics: 'from-blue-500 to-cyan-500',
  chemistry: 'from-emerald-500 to-green-500',
  mathematics: 'from-purple-500 to-pink-500'
};

export default function Quizzes() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [quizStartTime, setQuizStartTime] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [hintText, setHintText] = useState('');
  const [hintLoading, setHintLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [analysisLoading, setAnalysisLoading] = useState(false);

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

  const saveAttemptMutation = useMutation({
    mutationFn: (data) => base44.entities.QuizAttempt.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizAttempts'] });
    }
  });

  const startQuiz = (quiz) => {
    setActiveQuiz(quiz);
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setBookmarkedQuestions([]);
    setShowResults(false);
    setShowHint(false);
    setHintText('');
    setAiAnalysis(null);
    setTimeLeft((quiz.time_limit_minutes || 10) * 60);
    setQuizStartTime(Date.now());
  };

  React.useEffect(() => {
    let timer;
    if (activeQuiz && timeLeft > 0 && !showResults) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSubmitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [activeQuiz, showResults]);

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionIndex]: answerIndex
    }));
    setShowHint(false);
    setHintText('');
  };

  const handleGetHint = async () => {
    const question = activeQuiz.questions[currentQuestion];
    setHintLoading(true);
    try {
      const hint = await generateHint(question.question, question.options);
      setHintText(hint);
      setShowHint(true);
    } catch (error) {
      setHintText("Think about the key concepts related to this question. Try eliminating obviously wrong options first.");
      setShowHint(true);
    }
    setHintLoading(false);
  };

  const toggleBookmark = (questionIndex) => {
    setBookmarkedQuestions(prev =>
      prev.includes(questionIndex)
        ? prev.filter(q => q !== questionIndex)
        : [...prev, questionIndex]
    );
  };

  const handleSubmitQuiz = () => {
    const timeTaken = Math.floor((Date.now() - quizStartTime) / 1000);
    let correctCount = 0;
    const answers = [];

    activeQuiz.questions.forEach((q, idx) => {
      const isCorrect = selectedAnswers[idx] === q.correct;
      if (isCorrect) correctCount++;
      answers.push({
        question_index: idx,
        selected_answer: selectedAnswers[idx] ?? -1,
        is_correct: isCorrect
      });
    });

    const score = Math.round((correctCount / activeQuiz.questions.length) * 100);
    const passed = score >= (activeQuiz.passing_score || 60);

    saveAttemptMutation.mutate({
      quiz_id: activeQuiz.id,
      subject: activeQuiz.subject,
      topic_id: activeQuiz.topic_id,
      title: activeQuiz.title,
      score,
      total_questions: activeQuiz.questions.length,
      correct_answers: correctCount,
      time_taken_minutes: Math.floor(timeTaken / 60),
      passed,
      answers
    });

    setShowResults(true);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Quiz taking view
  if (activeQuiz && !showResults) {
    const question = activeQuiz.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / activeQuiz.questions.length) * 100;
    const isBookmarked = bookmarkedQuestions.includes(currentQuestion);

    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-blue-50/30 py-8">
        <div className="max-w-2xl mx-auto px-4">
          {/* Quiz Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-4 mb-6 border border-zinc-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-semibold text-zinc-900">{activeQuiz.topic_name}</h2>
                <p className="text-sm text-zinc-500">
                  Question {currentQuestion + 1} of {activeQuiz.questions.length}
                </p>
              </div>
              <motion.div
                animate={{ scale: timeLeft < 60 ? [1, 1.05, 1] : 1 }}
                transition={{ duration: timeLeft < 60 ? 1 : 0 }}
                className={cn(
                  "px-4 py-2 rounded-full font-mono font-semibold flex items-center gap-2",
                  timeLeft < 60 ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"
                )}
              >
                <Clock className="h-4 w-4" />
                {formatTime(timeLeft)}
              </motion.div>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: progress / 100 }}
              transition={{ duration: 0.5 }}
              className="h-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
              style={{ originX: 0 }}
            />
          </motion.div>

          {/* Question Card */}
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-3xl p-6 md:p-8 mb-6 border border-zinc-100"
          >
            <div className="flex items-center justify-between mb-6">
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                {question.difficulty || 'Medium'} Level
              </Badge>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleBookmark(currentQuestion)}
                className={cn(
                  "p-2 rounded-lg transition-colors",
                  isBookmarked ? "bg-amber-100 text-amber-600" : "bg-zinc-100 text-zinc-400 hover:bg-zinc-200"
                )}
              >
                <BookMarked className="h-5 w-5" />
              </motion.button>
            </div>

            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl font-medium text-zinc-900 mb-6"
            >
              {question.question}
            </motion.h3>

            <RadioGroup
              value={selectedAnswers[currentQuestion]?.toString()}
              onValueChange={(val) => handleAnswerSelect(currentQuestion, parseInt(val))}
              className="space-y-3 mb-6"
            >
              {question.options.map((option, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Label
                    htmlFor={`option-${idx}`}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all",
                      selectedAnswers[currentQuestion] === idx
                        ? "border-blue-600 bg-blue-50"
                        : "border-zinc-100 hover:border-zinc-200"
                    )}
                  >
                    <RadioGroupItem value={idx.toString()} id={`option-${idx}`} />
                    <span className="text-zinc-700">{option}</span>
                  </Label>
                </motion.div>
              ))}
            </RadioGroup>

            {/* Hint Section */}
            {showHint && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 p-4 rounded-xl bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200"
              >
                <div className="flex items-start gap-3">
                  <Lightbulb className="h-5 w-5 text-purple-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-purple-900 mb-1">💡 Hint</p>
                    <p className="text-sm text-purple-800">{hintText}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 flex-wrap">
              {!showHint && selectedAnswers[currentQuestion] !== undefined && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <Button
                    variant="outline"
                    onClick={handleGetHint}
                    disabled={hintLoading}
                    className="flex-1 min-w-[120px]"
                  >
                    {hintLoading ? (
                      <>
                        <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                        Getting hint...
                      </>
                    ) : (
                      <>
                        <Lightbulb className="h-4 w-4 mr-2" />
                        Get Hint
                      </>
                    )}
                  </Button>
                </motion.div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex gap-3 mt-6">
              {currentQuestion > 0 && (
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentQuestion(prev => prev - 1)}
                    className="w-full"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>
                </motion.div>
              )}
              
              {currentQuestion < activeQuiz.questions.length - 1 ? (
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                  <Button
                    onClick={() => setCurrentQuestion(prev => prev + 1)}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700"
                    disabled={selectedAnswers[currentQuestion] === undefined}
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </motion.div>
              ) : (
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                  <Button
                    onClick={handleSubmitQuiz}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                    disabled={Object.keys(selectedAnswers).length < activeQuiz.questions.length}
                  >
                    <Trophy className="h-4 w-4 mr-2" />
                    Submit Quiz
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Results view
  if (showResults && activeQuiz) {
    const correctCount = activeQuiz.questions.filter(
      (q, idx) => selectedAnswers[idx] === q.correct_answer
    ).length;
    const score = Math.round((correctCount / activeQuiz.questions.length) * 100);
    const passed = score >= (activeQuiz.passing_score || 70);

    // Generate AI analysis on first load
    React.useEffect(() => {
      if (!aiAnalysis && showResults) {
        setAnalysisLoading(true);
        analyzePerformance(
          activeQuiz.questions,
          selectedAnswers,
          activeQuiz.topic_name
        ).then(analysis => {
          setAiAnalysis(analysis);
          setAnalysisLoading(false);
        }).catch(err => {
          setAnalysisLoading(false);
          setAiAnalysis({
            summary: "Review your answers to identify weak areas",
            strongAreas: [],
            weakAreas: [],
            recommendations: []
          });
        });
      }
    }, [showResults, aiAnalysis]);

    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-blue-50/30 py-8">
        <div className="max-w-3xl mx-auto px-4">
          {/* Result Header */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={cn(
              "rounded-3xl p-8 text-center text-white mb-6 relative overflow-hidden",
              passed 
                ? "bg-gradient-to-br from-emerald-500 to-teal-600" 
                : "bg-gradient-to-br from-orange-500 to-red-600"
            )}
          >
            {/* Animated background */}
            <motion.div
              animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"
            />

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-20 h-20 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-4 relative z-10"
            >
              {passed ? (
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 2 }}>
                  <Trophy className="h-10 w-10" />
                </motion.div>
              ) : (
                <Target className="h-10 w-10" />
              )}
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-bold mb-2 relative z-10"
            >
              {passed ? "Congratulations! 🎉" : "Keep Practicing! 💪"}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-white/80 relative z-10"
            >
              {passed 
                ? "You've mastered this topic and demonstrated excellent understanding" 
                : "Review the concepts and try again to improve your score"}
            </motion.p>
          </motion.div>

          {/* Score Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-8 mb-6 shadow-sm"
          >
            <div className="grid grid-cols-4 gap-4 text-center">
              <motion.div
                whileHover={{ y: -4 }}
                className="p-4 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50"
              >
                <p className="text-2xl font-bold text-blue-600">{score}%</p>
                <p className="text-xs text-zinc-600 mt-1">Score</p>
              </motion.div>
              <motion.div
                whileHover={{ y: -4 }}
                className="p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-green-50"
              >
                <p className="text-2xl font-bold text-emerald-600">{correctCount}</p>
                <p className="text-xs text-zinc-600 mt-1">Correct</p>
              </motion.div>
              <motion.div
                whileHover={{ y: -4 }}
                className="p-4 rounded-xl bg-gradient-to-br from-red-50 to-orange-50"
              >
                <p className="text-2xl font-bold text-red-600">
                  {activeQuiz.questions.length - correctCount}
                </p>
                <p className="text-xs text-zinc-600 mt-1">Wrong</p>
              </motion.div>
              <motion.div
                whileHover={{ y: -4 }}
                className="p-4 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50"
              >
                <p className="text-2xl font-bold text-purple-600">
                  {Math.ceil(activeQuiz.time_limit_minutes)}min
                </p>
                <p className="text-xs text-zinc-600 mt-1">Limit</p>
              </motion.div>
            </div>
          </motion.div>

          {/* AI Analysis Section */}
          {!analysisLoading && aiAnalysis && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-3xl p-8 mb-6 border-2 border-purple-100"
            >
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="h-6 w-6 text-purple-600" />
                </motion.div>
                <h3 className="text-xl font-semibold text-zinc-900">AI Analysis</h3>
              </div>

              <div className="space-y-6">
                {/* Summary */}
                <div className="p-4 rounded-xl bg-purple-50 border border-purple-200">
                  <p className="text-zinc-700">
                    <span className="font-semibold text-purple-600">Summary: </span>
                    {aiAnalysis.summary}
                  </p>
                </div>

                {/* Strong Areas */}
                {aiAnalysis.strongAreas && aiAnalysis.strongAreas.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="h-5 w-5 text-emerald-600" />
                      <h4 className="font-semibold text-zinc-900">Strengths</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {aiAnalysis.strongAreas.map((area, idx) => (
                        <Badge key={idx} className="bg-emerald-100 text-emerald-700 border-0">
                          ✓ {area}
                        </Badge>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Weak Areas */}
                {aiAnalysis.weakAreas && aiAnalysis.weakAreas.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Flame className="h-5 w-5 text-orange-600" />
                      <h4 className="font-semibold text-zinc-900">Areas to Improve</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {aiAnalysis.weakAreas.map((area, idx) => (
                        <Badge key={idx} className="bg-orange-100 text-orange-700 border-0">
                          ⚠ {area}
                        </Badge>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Recommendations */}
                {aiAnalysis.recommendations && aiAnalysis.recommendations.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <MessageSquare className="h-5 w-5 text-blue-600" />
                      <h4 className="font-semibold text-zinc-900">Recommendations</h4>
                    </div>
                    <ul className="space-y-2">
                      {aiAnalysis.recommendations.map((rec, idx) => (
                        <li key={idx} className="text-sm text-zinc-700 flex gap-2">
                          <span className="text-blue-600 font-bold">{idx + 1}.</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {/* Answer Review */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-3xl p-8 mb-6"
          >
            <h3 className="font-semibold text-zinc-900 mb-4">Answer Review</h3>
            <div className="space-y-4">
              {activeQuiz.questions.map((q, idx) => {
                const isCorrect = selectedAnswers[idx] === q.correct_answer;
                const isBookmarked = bookmarkedQuestions.includes(idx);
                
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="p-4 rounded-xl bg-zinc-50 border border-zinc-100 hover:border-zinc-200 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                        isCorrect ? "bg-emerald-100" : "bg-red-100"
                      )}>
                        {isCorrect ? (
                          <CheckCircle className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-zinc-900 mb-2">{q.question}</p>
                        <p className="text-xs text-zinc-500">
                          Your answer: <span className={isCorrect ? "text-emerald-600 font-semibold" : "text-red-600 font-semibold"}>
                            {q.options[selectedAnswers[idx]] || "Not answered"}
                          </span>
                        </p>
                        {!isCorrect && (
                          <p className="text-xs text-emerald-600 mt-1 font-semibold">
                            Correct: {q.options[q.correct_answer]}
                          </p>
                        )}
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleBookmark(idx)}
                        className={cn(
                          "p-2 rounded-lg transition-colors shrink-0",
                          isBookmarked ? "bg-amber-100 text-amber-600" : "bg-zinc-100 text-zinc-400 hover:bg-zinc-200"
                        )}
                      >
                        <BookMarked className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex gap-3"
          >
            <Button
              variant="outline"
              onClick={() => {
                setActiveQuiz(null);
                setShowResults(false);
                setAiAnalysis(null);
              }}
              className="flex-1"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Quizzes
            </Button>
            <Button
              onClick={() => startQuiz(activeQuiz)}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
            >
              <Zap className="h-4 w-4 mr-2" />
              Retry Quiz
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  // Quiz list view
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-blue-50/30 to-purple-50/30 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-zinc-900 flex items-center gap-3"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Trophy className="h-8 w-8 text-amber-500" />
            </motion.div>
            Quizzes
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 mt-2"
          >
            Test your knowledge and track your progress with AI-powered insights
          </motion.p>
        </motion.div>

        {quizzes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-12 text-center border border-zinc-100"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Target className="h-16 w-16 text-zinc-300 mx-auto mb-4" />
            </motion.div>
            <h3 className="text-lg font-semibold text-zinc-900 mb-2">No Quizzes Available</h3>
            <p className="text-zinc-500 mb-6">Complete some topics to unlock quizzes</p>
            <Button 
              onClick={() => navigate(createPageUrl('Subjects'))}
              className="bg-gradient-to-r from-blue-600 to-blue-700"
            >
              <Play className="h-4 w-4 mr-2" />
              Start Learning
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid gap-4"
          >
            {quizzes.map((quiz, index) => {
              const Icon = subjectIcons[quiz.subject] || Target;
              const attempts = quizAttempts.filter(a => a.quiz_id === quiz.id);
              const bestScore = attempts.length > 0 
                ? Math.max(...attempts.map(a => a.score))
                : null;
              const attemptCount = attempts.length;

              return (
                <motion.div
                  key={quiz.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                  className="bg-white rounded-2xl p-6 border border-zinc-100 transition-all"
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      className={cn(
                        "w-14 h-14 rounded-xl flex items-center justify-center shrink-0",
                        quiz.subject === 'physics' && "bg-blue-100",
                        quiz.subject === 'chemistry' && "bg-emerald-100",
                        quiz.subject === 'mathematics' && "bg-purple-100"
                      )}
                    >
                      <Icon className={cn(
                        "h-7 w-7",
                        quiz.subject === 'physics' && "text-blue-600",
                        quiz.subject === 'chemistry' && "text-emerald-600",
                        quiz.subject === 'mathematics' && "text-purple-600"
                      )} />
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-zinc-900 mb-2">{quiz.topic_name}</h3>
                      <div className="flex items-center gap-3 flex-wrap text-sm text-zinc-600">
                        <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-zinc-50">
                          📝 {quiz.questions?.length || 0} questions
                        </span>
                        <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-zinc-50">
                          <Clock className="h-3 w-3" />
                          {quiz.time_limit_minutes || 10} min
                        </span>
                        {bestScore !== null && (
                          <motion.span
                            whileHover={{ scale: 1.05 }}
                            className={cn(
                              "px-2 py-1 rounded-full font-medium",
                              bestScore >= 70 
                                ? "bg-emerald-100 text-emerald-700" 
                                : "bg-amber-100 text-amber-700"
                            )}
                          >
                            🏆 Best: {bestScore}%
                          </motion.span>
                        )}
                        {attemptCount > 0 && (
                          <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700">
                            {attemptCount} attempt{attemptCount !== 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Button */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        onClick={() => startQuiz(quiz)}
                        className="bg-gradient-to-r from-zinc-900 to-zinc-800 hover:from-zinc-800 hover:to-zinc-700 shrink-0"
                      >
                        <Play className="h-4 w-4 mr-2" />
                        {bestScore !== null ? "Retry" : "Start"}
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </div>
  );
}