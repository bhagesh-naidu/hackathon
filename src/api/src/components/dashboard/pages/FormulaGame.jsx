import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Zap, Trophy, Clock, CheckCircle, XCircle,
  Play, RotateCcw, ChevronRight, Sparkles
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { createPageUrl } from '@/lib/utils';

// Sample formulas for the game
const formulaBank = {
  physics: [
    { formula: "v = u + at", concept: "Motion under constant acceleration", application: "Calculate final velocity" },
    { formula: "s = ut + ½at²", concept: "Displacement in uniformly accelerated motion", application: "Find distance traveled" },
    { formula: "F = ma", concept: "Newton's Second Law", application: "Calculate force from mass and acceleration" },
    { formula: "W = Fd cos θ", concept: "Work done", application: "Calculate work when force and displacement are not parallel" },
    { formula: "KE = ½mv²", concept: "Kinetic Energy", application: "Calculate energy of a moving object" },
    { formula: "PE = mgh", concept: "Gravitational Potential Energy", application: "Energy at height h" },
    { formula: "P = W/t", concept: "Power", application: "Rate of doing work" },
    { formula: "v² = u² + 2as", concept: "Velocity-displacement relation", application: "When time is unknown" },
    { formula: "T = 2π√(l/g)", concept: "Simple pendulum period", application: "Time period of oscillation" },
    { formula: "E = mc²", concept: "Mass-energy equivalence", application: "Einstein's famous equation" }
  ],
  chemistry: [
    { formula: "PV = nRT", concept: "Ideal Gas Law", application: "Relate pressure, volume, and temperature" },
    { formula: "pH = -log[H⁺]", concept: "pH calculation", application: "Measure acidity of solution" },
    { formula: "ΔG = ΔH - TΔS", concept: "Gibbs Free Energy", application: "Predict spontaneity of reaction" },
    { formula: "K = [products]/[reactants]", concept: "Equilibrium constant", application: "Concentration at equilibrium" },
    { formula: "n = m/M", concept: "Number of moles", application: "Convert mass to moles" },
    { formula: "M = n/V", concept: "Molarity", application: "Concentration of solution" }
  ],
  mathematics: [
    { formula: "(a+b)² = a² + 2ab + b²", concept: "Algebraic identity", application: "Expand perfect square" },
    { formula: "sin²θ + cos²θ = 1", concept: "Pythagorean identity", application: "Simplify trigonometric expressions" },
    { formula: "d/dx(xⁿ) = nxⁿ⁻¹", concept: "Power rule of differentiation", application: "Find derivatives" },
    { formula: "∫xⁿdx = xⁿ⁺¹/(n+1) + C", concept: "Power rule of integration", application: "Find integrals" },
    { formula: "x = (-b ± √(b²-4ac))/2a", concept: "Quadratic formula", application: "Solve quadratic equations" },
    { formula: "Σr = n(n+1)/2", concept: "Sum of first n natural numbers", application: "Arithmetic progression" }
  ]
};

const gameModes = [
  {
    id: 'flash',
    name: 'Formula Flash',
    description: 'Match formulas to their concepts',
    icon: Zap,
    color: 'from-amber-500 to-orange-500'
  },
  {
    id: 'rapid',
    name: 'Rapid Fire',
    description: '60 seconds to identify as many as possible',
    icon: Clock,
    color: 'from-red-500 to-pink-500'
  },
  {
    id: 'match',
    name: 'Match Game',
    description: 'Connect formulas with applications',
    icon: Trophy,
    color: 'from-purple-500 to-indigo-500'
  }
];

export default function FormulaGame() {
  const navigate = useNavigate();
  const [gameMode, setGameMode] = useState(null);
  const [subject, setSubject] = useState('physics');
  const [isPlaying, setIsPlaying] = useState(false);
  const [showResults, setShowResults] = useState(false);
  
  // Game state
  const [currentFormula, setCurrentFormula] = useState(null);
  const [options, setOptions] = useState([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const allFormulas = formulaBank[subject] || formulaBank.physics;

  const startGame = (mode) => {
    setGameMode(mode);
    setIsPlaying(true);
    setShowResults(false);
    setScore(0);
    setStreak(0);
    setQuestionsAnswered(0);
    setCorrectAnswers(0);
    setTimeLeft(mode === 'rapid' ? 60 : 0);
    loadNextQuestion();
  };

  const loadNextQuestion = () => {
    const randomIndex = Math.floor(Math.random() * allFormulas.length);
    const formula = allFormulas[randomIndex];
    setCurrentFormula(formula);
    setFeedback(null);

    // Generate options (1 correct + 3 wrong)
    const wrongOptions = allFormulas
      .filter((f, i) => i !== randomIndex)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(f => gameMode === 'match' ? f.application : f.concept);

    const correctOption = gameMode === 'match' ? formula.application : formula.concept;
    const allOptions = [...wrongOptions, correctOption].sort(() => Math.random() - 0.5);
    setOptions(allOptions);
  };

  const handleAnswer = (selected) => {
    const correct = gameMode === 'match' ? currentFormula.application : currentFormula.concept;
    const isCorrect = selected === correct;

    setFeedback({ isCorrect, correct });
    setQuestionsAnswered(prev => prev + 1);

    if (isCorrect) {
      setScore(prev => prev + (10 * (streak + 1)));
      setStreak(prev => prev + 1);
      setCorrectAnswers(prev => prev + 1);
    } else {
      setStreak(0);
    }

    setTimeout(() => {
      if (gameMode === 'rapid' && timeLeft > 0) {
        loadNextQuestion();
      } else if (gameMode !== 'rapid') {
        if (questionsAnswered + 1 >= 10) {
          endGame();
        } else {
          loadNextQuestion();
        }
      }
    }, 1000);
  };

  const endGame = () => {
    setIsPlaying(false);
    setShowResults(true);
  };

  // Timer for rapid fire mode
  useEffect(() => {
    let timer;
    if (isPlaying && gameMode === 'rapid' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            endGame();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, gameMode, timeLeft]);

  // Mode selection screen
  if (!gameMode) {
    return (
      <div className="min-h-screen bg-zinc-50 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-4">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-zinc-900">Formula Games</h1>
            <p className="text-zinc-500 mt-2">Make revision fun and interactive</p>
          </motion.div>

          {/* Subject Selection */}
          <div className="flex justify-center gap-2 mb-8">
            {['physics', 'chemistry', 'mathematics'].map(sub => (
              <Button
                key={sub}
                variant={subject === sub ? "default" : "outline"}
                onClick={() => setSubject(sub)}
                className={cn(
                  "capitalize rounded-full",
                  subject === sub && "bg-zinc-900"
                )}
              >
                {sub}
              </Button>
            ))}
          </div>

          {/* Game Modes */}
          <div className="space-y-4">
            {gameModes.map((mode, index) => {
              const Icon = mode.icon;
              return (
                <motion.button
                  key={mode.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => startGame(mode.id)}
                  className="w-full bg-white rounded-2xl p-5 border border-zinc-100 text-left hover:shadow-md transition-all flex items-center gap-4"
                >
                  <div className={cn(
                    "w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br",
                    mode.color
                  )}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-zinc-900">{mode.name}</h3>
                    <p className="text-sm text-zinc-500">{mode.description}</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-zinc-400" />
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Results screen
  if (showResults) {
    const accuracy = questionsAnswered > 0 ? Math.round((correctAnswers / questionsAnswered) * 100) : 0;

    return (
      <div className="min-h-screen bg-zinc-50 py-8">
        <div className="max-w-md mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-8 text-white text-center mb-6"
          >
            <Trophy className="h-16 w-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-2">Game Over!</h2>
            <p className="text-white/80">Great practice session</p>
          </motion.div>

          <div className="bg-white rounded-3xl p-6 mb-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-3xl font-bold text-zinc-900">{score}</p>
                <p className="text-sm text-zinc-500">Points</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-emerald-600">{correctAnswers}</p>
                <p className="text-sm text-zinc-500">Correct</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-zinc-900">{accuracy}%</p>
                <p className="text-sm text-zinc-500">Accuracy</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => {
                setGameMode(null);
                setShowResults(false);
              }}
              className="flex-1"
            >
              Change Mode
            </Button>
            <Button
              onClick={() => startGame(gameMode)}
              className="flex-1 bg-zinc-900"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Play Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Game playing screen
  return (
    <div className="min-h-screen bg-zinc-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* Game Header */}
        <div className="bg-white rounded-2xl p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-zinc-900">{score}</p>
              <p className="text-xs text-zinc-500">Score</p>
            </div>
            {streak > 0 && (
              <Badge className="bg-orange-100 text-orange-700">
                🔥 {streak} streak
              </Badge>
            )}
          </div>
          
          {gameMode === 'rapid' ? (
            <div className={cn(
              "px-4 py-2 rounded-full font-mono font-semibold",
              timeLeft < 10 ? "bg-red-100 text-red-700" : "bg-zinc-100 text-zinc-700"
            )}>
              <Clock className="h-4 w-4 inline mr-2" />
              {timeLeft}s
            </div>
          ) : (
            <div className="text-sm text-zinc-500">
              {questionsAnswered + 1} / 10
            </div>
          )}
        </div>

        {/* Formula Card */}
        <motion.div
          key={questionsAnswered}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 mb-6"
        >
          <p className="text-sm text-zinc-500 mb-2 text-center">
            {gameMode === 'match' ? "What is this formula used for?" : "What concept does this represent?"}
          </p>
          <div className="text-center py-8 bg-zinc-50 rounded-2xl mb-6">
            <p className="text-3xl md:text-4xl font-mono font-bold text-zinc-900">
              {currentFormula?.formula}
            </p>
          </div>

          <div className="space-y-3">
            {options.map((option, idx) => (
              <motion.button
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => !feedback && handleAnswer(option)}
                disabled={!!feedback}
                className={cn(
                  "w-full p-4 rounded-xl border-2 text-left transition-all",
                  feedback 
                    ? option === feedback.correct
                      ? "border-emerald-500 bg-emerald-50"
                      : feedback.isCorrect === false && option !== feedback.correct
                        ? "border-zinc-200 bg-zinc-50"
                        : "border-zinc-200"
                    : "border-zinc-100 hover:border-zinc-300"
                )}
              >
                <div className="flex items-center gap-3">
                  {feedback && option === feedback.correct && (
                    <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
                  )}
                  <span className="text-zinc-700">{option}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <Button
          variant="outline"
          onClick={() => {
            setGameMode(null);
            setIsPlaying(false);
          }}
          className="w-full"
        >
          End Game
        </Button>
      </div>
    </div>
  );
}