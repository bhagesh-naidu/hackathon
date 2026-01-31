// AI Service for generating quiz content and insights
// Uses OpenAI API for generating questions, hints, and explanations
// Gracefully falls back to mock data if API unavailable

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY || '';

// Fallback to mock questions if AI unavailable
const generateQuestionFallback = (topic, difficulty) => {
  const questionBank = {
    physics: {
      easy: [
        {
          question: "What is the SI unit of force?",
          options: ["Newton", "Joule", "Watt", "Pascal"],
          correct: 0,
          explanation: "Newton (N) is the SI unit of force, defined as the force required to accelerate 1 kg at 1 m/s²"
        },
        {
          question: "What is the value of gravitational acceleration on Earth's surface?",
          options: ["9.8 m/s²", "10 m/s²", "8.8 m/s²", "12 m/s²"],
          correct: 0,
          explanation: "Gravitational acceleration is approximately 9.8 m/s² near Earth's surface, often approximated as 10 m/s²"
        }
      ],
      medium: [
        {
          question: "A 2 kg object is pushed by a 10 N force on a frictionless surface. What is its acceleration?",
          options: ["2 m/s²", "5 m/s²", "10 m/s²", "20 m/s²"],
          correct: 1,
          explanation: "Using F = ma, acceleration = 10 N / 2 kg = 5 m/s²"
        }
      ],
      hard: [
        {
          question: "Two particles collide elastically. If their masses are equal, what happens?",
          options: ["They stick together", "They exchange velocities", "They move together", "No collision occurs"],
          correct: 1,
          explanation: "In an elastic collision between equal masses, the velocities are exchanged"
        }
      ]
    },
    chemistry: {
      easy: [
        {
          question: "What is the chemical formula for water?",
          options: ["H2O", "CO2", "O2", "H2O2"],
          correct: 0,
          explanation: "Water is composed of 2 hydrogen atoms and 1 oxygen atom"
        },
        {
          question: "What is the atomic number of carbon?",
          options: ["6", "8", "4", "12"],
          correct: 0,
          explanation: "Carbon has atomic number 6, with 6 protons and typically 6 neutrons"
        }
      ],
      medium: [
        {
          question: "What is the pH of a neutral solution?",
          options: ["7", "0", "14", "1"],
          correct: 0,
          explanation: "pH = 7 indicates a neutral solution where [H+] = [OH-]"
        }
      ],
      hard: [
        {
          question: "What is the hybridization of carbon in benzene?",
          options: ["sp3", "sp", "sp2", "sp3d"],
          correct: 2,
          explanation: "In benzene, carbon atoms are sp2 hybridized, forming trigonal planar geometry"
        }
      ]
    },
    mathematics: {
      easy: [
        {
          question: "What is 5 + 3?",
          options: ["8", "7", "9", "6"],
          correct: 0,
          explanation: "Basic addition: 5 + 3 = 8"
        },
        {
          question: "What is the value of sin(90°)?",
          options: ["1", "0", "undefined", "-1"],
          correct: 0,
          explanation: "sin(90°) = 1, the sine function reaches its maximum at 90 degrees"
        }
      ],
      medium: [
        {
          question: "What is the derivative of x²?",
          options: ["2x", "x", "x³", "2"],
          correct: 0,
          explanation: "Using the power rule: d/dx(x²) = 2x"
        }
      ],
      hard: [
        {
          question: "What is the limit of (sin x)/x as x approaches 0?",
          options: ["1", "0", "undefined", "infinity"],
          correct: 0,
          explanation: "This is a fundamental limit in calculus: lim(x→0) sin(x)/x = 1"
        }
      ]
    }
  };

  const fallbackQuestion = {
    question: "What is the correct answer to this question?",
    options: ["Option A", "Option B", "Option C", "Option D"],
    correct: 0,
    explanation: "This is a placeholder question. Connect to OpenAI API for generated content."
  };

  try {
    const subjectQuestions = questionBank[topic] || {};
    const difficultyQuestions = subjectQuestions[difficulty] || [];
    return difficultyQuestions.length > 0
      ? difficultyQuestions[Math.floor(Math.random() * difficultyQuestions.length)]
      : fallbackQuestion;
  } catch {
    return fallbackQuestion;
  }
};

// Generate quiz questions using OpenAI (requires VITE_OPENAI_API_KEY env var)
export const generateQuizQuestion = async (topic, difficulty = 'medium') => {
  // If no API key, use fallback
  if (!OPENAI_API_KEY) {
    return generateQuestionFallback(topic, difficulty);
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{
          role: 'user',
          content: `Generate a ${difficulty} difficulty multiple choice question for ${topic} (${difficulty}). 
          Return JSON with: question, options (array of 4 strings), correct (index 0-3), explanation.
          Format: {"question":"...", "options":[...], "correct":0, "explanation":"..."}`
        }],
        temperature: 0.7,
        max_tokens: 300
      })
    });

    if (!response.ok) {
      console.warn('OpenAI API error, using fallback');
      return generateQuestionFallback(topic, difficulty);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    
    // Parse JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    return generateQuestionFallback(topic, difficulty);
  } catch (error) {
    console.warn('AI generation failed:', error);
    return generateQuestionFallback(topic, difficulty);
  }
};

// Generate hints for a question using AI
export const generateHint = async (question, topic) => {
  if (!OPENAI_API_KEY) {
    return "Think about the key concepts related to this topic.";
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{
          role: 'user',
          content: `Generate a helpful hint for this ${topic} question: "${question}". 
          Keep it brief (1-2 sentences) and guide without giving away the answer.`
        }],
        temperature: 0.7,
        max_tokens: 100
      })
    });

    if (!response.ok) {
      return "Review the relevant chapter and concepts.";
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch {
    return "Review the relevant chapter and concepts.";
  }
};

// Generate study tips based on weak areas
export const generateStudyTips = async (weakAreas, studyHours) => {
  if (!OPENAI_API_KEY) {
    return {
      tips: [
        "Focus on fundamentals before advanced topics",
        "Practice problems regularly to strengthen weak areas",
        "Review mistakes and understand the concepts",
        "Use spaced repetition for better retention"
      ],
      schedule: generateScheduleFallback(weakAreas, studyHours)
    };
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{
          role: 'user',
          content: `Generate 4 personalized study tips for someone weak in: ${weakAreas.join(', ')}. 
          They have ${studyHours} hours daily. Return as JSON array: ["tip1", "tip2", "tip3", "tip4"]`
        }],
        temperature: 0.7,
        max_tokens: 300
      })
    });

    if (!response.ok) {
      return {
        tips: [
          "Focus on fundamentals before advanced topics",
          "Practice problems regularly to strengthen weak areas",
          "Review mistakes and understand the concepts",
          "Use spaced repetition for better retention"
        ],
        schedule: generateScheduleFallback(weakAreas, studyHours)
      };
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    const tips = jsonMatch ? JSON.parse(jsonMatch[0]) : [];

    return {
      tips: tips.slice(0, 4),
      schedule: generateScheduleFallback(weakAreas, studyHours)
    };
  } catch {
    return {
      tips: [
        "Focus on fundamentals before advanced topics",
        "Practice problems regularly to strengthen weak areas",
        "Review mistakes and understand the concepts",
        "Use spaced repetition for better retention"
      ],
      schedule: generateScheduleFallback(weakAreas, studyHours)
    };
  }
};

// Fallback schedule generator
const generateScheduleFallback = (weakAreas, studyHours) => {
  const hoursPerSubject = Math.floor(studyHours / (weakAreas.length || 3));
  return weakAreas.map(area => ({
    subject: area,
    hours: hoursPerSubject,
    priority: 'high',
    focus: 'concepts'
  }));
};

// Analyze performance and generate insights
export const analyzePerformance = (quizResults, topicProgress) => {
  const insights = {
    averageScore: 0,
    strongAreas: [],
    weakAreas: [],
    recommendations: [],
    nextSteps: []
  };

  if (!quizResults || quizResults.length === 0) {
    return insights;
  }

  // Calculate average score
  const totalScore = quizResults.reduce((sum, q) => sum + (q.score || 0), 0);
  insights.averageScore = Math.round(totalScore / quizResults.length);

  // Identify strong and weak areas
  const subjectScores = {};
  quizResults.forEach(q => {
    if (!subjectScores[q.subject]) {
      subjectScores[q.subject] = { scores: [], count: 0 };
    }
    subjectScores[q.subject].scores.push(q.score || 0);
    subjectScores[q.subject].count++;
  });

  Object.entries(subjectScores).forEach(([subject, data]) => {
    const avg = data.scores.reduce((a, b) => a + b, 0) / data.scores.length;
    if (avg >= 80) {
      insights.strongAreas.push(subject);
    } else if (avg < 60) {
      insights.weakAreas.push(subject);
    }
  });

  // Generate recommendations
  if (insights.weakAreas.length > 0) {
    insights.recommendations.push(`Focus on ${insights.weakAreas.join(', ')} - below 60% accuracy`);
  }
  if (insights.averageScore >= 80) {
    insights.recommendations.push('You\'re doing great! Try harder difficulty questions');
  }

  insights.nextSteps = [
    `Review weak areas: ${insights.weakAreas.join(', ') || 'none identified'}`,
    'Practice more questions on difficult concepts',
    'Take another full-length quiz to assess progress'
  ];

  return insights;
};

export default {
  generateQuizQuestion,
  generateHint,
  generateStudyTips,
  analyzePerformance
};
