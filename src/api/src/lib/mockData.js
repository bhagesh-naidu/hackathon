// Mock data service for local development
// Provides sample data when backend is unavailable

export const mockStudyPlan = {
  exam_type: 'jee_main',
  exam_date: new Date(Date.now() + 86 * 24 * 60 * 60 * 1000).toISOString(), // 86 days from now
  daily_hours: 4,
  subjects: ['physics', 'chemistry', 'mathematics'],
  weak_subjects: [],
  onboarding_complete: true,
  current_streak: 0,
  longest_streak: 0,
  total_study_hours: 0,
  last_study_date: new Date().toISOString()
};

export const mockTopics = [
  // PHYSICS - Mechanics Chapter
  {
    id: '1',
    name: 'Newton\'s Laws of Motion',
    subject: 'physics',
    chapter: 'Mechanics',
    difficulty: 'medium',
    estimated_hours: 6,
    description: 'Understanding the three fundamental laws of motion and their applications',
    learning_objectives: ['Understand inertia', 'Apply F=ma', 'Action-reaction pairs'],
    prerequisites: [],
    pyq_frequency: 'high',
    importance_score: 95,
    video_duration: 45
  },
  {
    id: '2',
    name: 'Kinematics - Motion in One Dimension',
    subject: 'physics',
    chapter: 'Mechanics',
    difficulty: 'easy',
    estimated_hours: 5,
    description: 'Describing motion using position, velocity, and acceleration equations',
    learning_objectives: ['Analyze motion graphs', 'Solve kinematic equations', 'Free fall problems'],
    prerequisites: ['basic math'],
    pyq_frequency: 'high',
    importance_score: 90,
    video_duration: 50
  },
  {
    id: '3',
    name: 'Projectile Motion',
    subject: 'physics',
    chapter: 'Mechanics',
    difficulty: 'medium',
    estimated_hours: 7,
    description: 'Motion of objects under gravity with initial velocity at angles',
    learning_objectives: ['Range and height formulas', 'Trajectory analysis', 'Optimal angle'],
    prerequisites: ['1', '2'],
    pyq_frequency: 'high',
    importance_score: 88,
    video_duration: 55
  },
  {
    id: '4',
    name: 'Work, Energy and Power',
    subject: 'physics',
    chapter: 'Mechanics',
    difficulty: 'hard',
    estimated_hours: 8,
    description: 'Conservation of energy, work-energy theorem, and power calculations',
    learning_objectives: ['Calculate work and energy', 'Apply work-energy theorem', 'Power calculations'],
    prerequisites: ['1'],
    pyq_frequency: 'high',
    importance_score: 92,
    video_duration: 60
  },
  {
    id: '5',
    name: 'Circular Motion',
    subject: 'physics',
    chapter: 'Mechanics',
    difficulty: 'hard',
    estimated_hours: 7,
    description: 'Uniform circular motion, centripetal force, and angular kinematics',
    learning_objectives: ['Angular velocity and acceleration', 'Centripetal force', 'Orbital mechanics'],
    prerequisites: ['1', '3'],
    pyq_frequency: 'medium',
    importance_score: 85,
    video_duration: 50
  },

  // PHYSICS - Thermodynamics Chapter
  {
    id: '6',
    name: 'Heat and Temperature',
    subject: 'physics',
    chapter: 'Thermodynamics',
    difficulty: 'easy',
    estimated_hours: 5,
    description: 'Understanding heat transfer, temperature scales, and thermal properties',
    learning_objectives: ['Heat transfer mechanisms', 'Temperature measurement', 'Specific heat'],
    prerequisites: [],
    pyq_frequency: 'medium',
    importance_score: 75,
    video_duration: 40
  },
  {
    id: '7',
    name: 'Thermodynamic Laws',
    subject: 'physics',
    chapter: 'Thermodynamics',
    difficulty: 'hard',
    estimated_hours: 8,
    description: 'First law, second law, entropy, and free energy concepts',
    learning_objectives: ['Apply first law', 'Entropy calculations', 'Free energy'],
    prerequisites: ['6'],
    pyq_frequency: 'high',
    importance_score: 90,
    video_duration: 65
  },

  // PHYSICS - Electrostatics Chapter
  {
    id: '8',
    name: 'Coulomb\'s Law and Electric Field',
    subject: 'physics',
    chapter: 'Electrostatics',
    difficulty: 'medium',
    estimated_hours: 6,
    description: 'Electric charges, Coulomb\'s law, and electric field concepts',
    learning_objectives: ['Coulomb\'s law calculations', 'Field due to distributions', 'Superposition'],
    prerequisites: [],
    pyq_frequency: 'high',
    importance_score: 93,
    video_duration: 55
  },
  {
    id: '9',
    name: 'Electric Potential and Capacitance',
    subject: 'physics',
    chapter: 'Electrostatics',
    difficulty: 'medium',
    estimated_hours: 7,
    description: 'Electric potential, equipotential surfaces, and capacitor systems',
    learning_objectives: ['Potential calculations', 'Capacitance formulas', 'Energy storage'],
    prerequisites: ['8'],
    pyq_frequency: 'high',
    importance_score: 88,
    video_duration: 60
  },
  {
    id: '10',
    name: 'Gauss\'s Law',
    subject: 'physics',
    chapter: 'Electrostatics',
    difficulty: 'hard',
    estimated_hours: 6,
    description: 'Application of Gauss\'s law for symmetric charge distributions',
    learning_objectives: ['Flux calculations', 'Gauss\'s law applications', 'Field symmetry'],
    prerequisites: ['8'],
    pyq_frequency: 'medium',
    importance_score: 80,
    video_duration: 50
  },

  // CHEMISTRY - Organic Chemistry Chapter
  {
    id: '11',
    name: 'Hydrocarbons - Alkanes and Alkenes',
    subject: 'chemistry',
    chapter: 'Organic Chemistry',
    difficulty: 'medium',
    estimated_hours: 7,
    description: 'Structure, nomenclature, and reactions of alkanes and alkenes',
    learning_objectives: ['IUPAC naming', 'Isomerism', 'Combustion reactions'],
    prerequisites: [],
    pyq_frequency: 'high',
    importance_score: 92,
    video_duration: 55
  },
  {
    id: '12',
    name: 'Alcohols, Aldehydes, and Ketones',
    subject: 'chemistry',
    chapter: 'Organic Chemistry',
    difficulty: 'hard',
    estimated_hours: 8,
    description: 'Functional groups containing oxygen and their reactions',
    learning_objectives: ['Oxidation-reduction', 'Aldol condensation', 'Grignard reactions'],
    prerequisites: ['11'],
    pyq_frequency: 'high',
    importance_score: 89,
    video_duration: 65
  },
  {
    id: '13',
    name: 'Carboxylic Acids and Derivatives',
    subject: 'chemistry',
    chapter: 'Organic Chemistry',
    difficulty: 'hard',
    estimated_hours: 8,
    description: 'Carboxylic acids, esters, and amide chemistry',
    learning_objectives: ['Acid reactions', 'Esterification', 'Amide formation'],
    prerequisites: ['12'],
    pyq_frequency: 'medium',
    importance_score: 82,
    video_duration: 60
  },
  {
    id: '14',
    name: 'Aromatic Compounds and Benzene',
    subject: 'chemistry',
    chapter: 'Organic Chemistry',
    difficulty: 'hard',
    estimated_hours: 7,
    description: 'Aromaticity, benzene structure, and electrophilic aromatic substitution',
    learning_objectives: ['Aromaticity rules', 'EAS mechanisms', 'Directing effects'],
    prerequisites: ['11'],
    pyq_frequency: 'high',
    importance_score: 90,
    video_duration: 55
  },

  // CHEMISTRY - Inorganic Chemistry Chapter
  {
    id: '15',
    name: 'Periodic Table and Periodic Properties',
    subject: 'chemistry',
    chapter: 'Inorganic Chemistry',
    difficulty: 'easy',
    estimated_hours: 4,
    description: 'Organization of periodic table and periodic trends',
    learning_objectives: ['Periodicity patterns', 'Atomic radius trends', 'Ionization energy'],
    prerequisites: [],
    pyq_frequency: 'medium',
    importance_score: 70,
    video_duration: 40
  },
  {
    id: '16',
    name: 'Chemical Bonding - Ionic and Covalent',
    subject: 'chemistry',
    chapter: 'Inorganic Chemistry',
    difficulty: 'medium',
    estimated_hours: 6,
    description: 'Types of chemical bonds and bonding theories',
    learning_objectives: ['Lewis structures', 'VSEPR theory', 'Hybridization'],
    prerequisites: ['15'],
    pyq_frequency: 'high',
    importance_score: 88,
    video_duration: 55
  },
  {
    id: '17',
    name: 'Redox Reactions and Electrochemistry',
    subject: 'chemistry',
    chapter: 'Inorganic Chemistry',
    difficulty: 'hard',
    estimated_hours: 7,
    description: 'Oxidation-reduction reactions and electrochemical cells',
    learning_objectives: ['Balance redox equations', 'Cell potentials', 'Faraday\'s law'],
    prerequisites: ['16'],
    pyq_frequency: 'high',
    importance_score: 91,
    video_duration: 65
  },
  {
    id: '18',
    name: 'Coordination Complexes',
    subject: 'chemistry',
    chapter: 'Inorganic Chemistry',
    difficulty: 'hard',
    estimated_hours: 6,
    description: 'Coordination chemistry, ligands, and complex structures',
    learning_objectives: ['Crystal field theory', 'Isomerism', 'Color and magnetism'],
    prerequisites: ['16'],
    pyq_frequency: 'medium',
    importance_score: 75,
    video_duration: 50
  },

  // MATHEMATICS - Algebra Chapter
  {
    id: '19',
    name: 'Quadratic Equations and Inequalities',
    subject: 'mathematics',
    chapter: 'Algebra',
    difficulty: 'medium',
    estimated_hours: 5,
    description: 'Solving quadratic equations and systems of inequalities',
    learning_objectives: ['Quadratic formula', 'Vieta\'s formulas', 'Nature of roots'],
    prerequisites: [],
    pyq_frequency: 'high',
    importance_score: 88,
    video_duration: 45
  },
  {
    id: '20',
    name: 'Sequences and Series',
    subject: 'mathematics',
    chapter: 'Algebra',
    difficulty: 'medium',
    estimated_hours: 6,
    description: 'Arithmetic and geometric progressions, summation formulas',
    learning_objectives: ['AP and GP terms', 'Sum formulas', 'Convergence'],
    prerequisites: [],
    pyq_frequency: 'high',
    importance_score: 85,
    video_duration: 50
  },
  {
    id: '21',
    name: 'Binomial Theorem',
    subject: 'mathematics',
    chapter: 'Algebra',
    difficulty: 'medium',
    estimated_hours: 5,
    description: 'Binomial expansion and its applications',
    learning_objectives: ['Binomial coefficients', 'General term', 'Approximations'],
    prerequisites: ['20'],
    pyq_frequency: 'medium',
    importance_score: 78,
    video_duration: 40
  },
  {
    id: '22',
    name: 'Complex Numbers',
    subject: 'mathematics',
    chapter: 'Algebra',
    difficulty: 'hard',
    estimated_hours: 6,
    description: 'Complex number operations and De Moivre\'s theorem',
    learning_objectives: ['Polar form', 'De Moivre\'s theorem', 'Roots of unity'],
    prerequisites: ['19'],
    pyq_frequency: 'medium',
    importance_score: 80,
    video_duration: 55
  },

  // MATHEMATICS - Calculus Chapter
  {
    id: '23',
    name: 'Limits and Continuity',
    subject: 'mathematics',
    chapter: 'Calculus',
    difficulty: 'medium',
    estimated_hours: 5,
    description: 'Concept of limits and continuity of functions',
    learning_objectives: ['Limit theorems', 'Continuity definition', 'Discontinuities'],
    prerequisites: [],
    pyq_frequency: 'high',
    importance_score: 87,
    video_duration: 50
  },
  {
    id: '24',
    name: 'Differentiation - Basic Concepts',
    subject: 'mathematics',
    chapter: 'Calculus',
    difficulty: 'medium',
    estimated_hours: 6,
    description: 'Derivative concepts and differentiation rules',
    learning_objectives: ['Derivative definition', 'Chain rule', 'Implicit differentiation'],
    prerequisites: ['23'],
    pyq_frequency: 'high',
    importance_score: 92,
    video_duration: 55
  },
  {
    id: '25',
    name: 'Applications of Differentiation',
    subject: 'mathematics',
    chapter: 'Calculus',
    difficulty: 'hard',
    estimated_hours: 7,
    description: 'Maxima, minima, and curve sketching',
    learning_objectives: ['Critical points', 'Optimization', 'L\'Hôpital\'s rule'],
    prerequisites: ['24'],
    pyq_frequency: 'high',
    importance_score: 90,
    video_duration: 60
  },
  {
    id: '26',
    name: 'Integration - Concepts and Methods',
    subject: 'mathematics',
    chapter: 'Calculus',
    difficulty: 'hard',
    estimated_hours: 8,
    description: 'Integration techniques and fundamental theorem of calculus',
    learning_objectives: ['Substitution', 'By parts', 'Partial fractions'],
    prerequisites: ['24'],
    pyq_frequency: 'high',
    importance_score: 93,
    video_duration: 65
  },
  {
    id: '27',
    name: 'Definite Integrals and Area',
    subject: 'mathematics',
    chapter: 'Calculus',
    difficulty: 'hard',
    estimated_hours: 6,
    description: 'Definite integrals, area under curves, and volume calculations',
    learning_objectives: ['Area between curves', 'Volume of solids', 'Improper integrals'],
    prerequisites: ['26'],
    pyq_frequency: 'high',
    importance_score: 88,
    video_duration: 55
  },

  // MATHEMATICS - Trigonometry Chapter
  {
    id: '28',
    name: 'Trigonometric Ratios and Functions',
    subject: 'mathematics',
    chapter: 'Trigonometry',
    difficulty: 'easy',
    estimated_hours: 5,
    description: 'Trigonometric ratios, functions, and their graphs',
    learning_objectives: ['Sine and cosine', 'Periodic functions', 'Transformations'],
    prerequisites: [],
    pyq_frequency: 'high',
    importance_score: 89,
    video_duration: 50
  },
  {
    id: '29',
    name: 'Trigonometric Equations and Identities',
    subject: 'mathematics',
    chapter: 'Trigonometry',
    difficulty: 'medium',
    estimated_hours: 6,
    description: 'Solving trigonometric equations and proving identities',
    learning_objectives: ['Equation solving', 'Identity proofs', 'General solutions'],
    prerequisites: ['28'],
    pyq_frequency: 'medium',
    importance_score: 80,
    video_duration: 55
  },

  // MATHEMATICS - Vectors and 3D Chapter
  {
    id: '30',
    name: 'Vectors and 3D Geometry',
    subject: 'mathematics',
    chapter: '3D Geometry',
    difficulty: 'hard',
    estimated_hours: 7,
    description: 'Vector operations, 3D coordinates, and geometric applications',
    learning_objectives: ['Dot and cross products', 'Lines and planes', 'Distance formulas'],
    prerequisites: [],
    pyq_frequency: 'high',
    importance_score: 86,
    video_duration: 60
  }
];

export const mockTopicProgress = [
  // Physics Progress
  {
    id: '1',
    topic_id: '1',
    topic_name: 'Newton\'s Laws of Motion',
    subject: 'physics',
    status: 'completed',
    learning_completed: true,
    practice_completed: true,
    quiz_passed: true,
    best_quiz_score: 88,
    time_spent_hours: 5.2,
    last_studied: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '2',
    topic_id: '2',
    topic_name: 'Kinematics',
    subject: 'physics',
    status: 'in_progress',
    learning_completed: true,
    practice_completed: false,
    quiz_passed: false,
    best_quiz_score: 0,
    time_spent_hours: 3.5,
    last_studied: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '3',
    topic_id: '3',
    topic_name: 'Work and Energy',
    subject: 'physics',
    status: 'in_progress',
    learning_completed: true,
    practice_completed: true,
    quiz_passed: false,
    best_quiz_score: 62,
    time_spent_hours: 4.8,
    last_studied: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '4',
    topic_id: '4',
    topic_name: 'Gravitation',
    subject: 'physics',
    status: 'not_started',
    learning_completed: false,
    practice_completed: false,
    quiz_passed: false,
    best_quiz_score: 0,
    time_spent_hours: 0,
    last_studied: null
  },
  // Chemistry Progress
  {
    id: '5',
    topic_id: '9',
    topic_name: 'Organic Chemistry - Hydrocarbons',
    subject: 'chemistry',
    status: 'completed',
    learning_completed: true,
    practice_completed: true,
    quiz_passed: true,
    best_quiz_score: 92,
    time_spent_hours: 6.1,
    last_studied: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '6',
    topic_id: '12',
    topic_name: 'Inorganic Chemistry - Periodic Table',
    subject: 'chemistry',
    status: 'in_progress',
    learning_completed: true,
    practice_completed: true,
    quiz_passed: false,
    best_quiz_score: 75,
    time_spent_hours: 4.2,
    last_studied: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '7',
    topic_id: '14',
    topic_name: 'General Chemistry - Stoichiometry',
    subject: 'chemistry',
    status: 'not_started',
    learning_completed: false,
    practice_completed: false,
    quiz_passed: false,
    best_quiz_score: 0,
    time_spent_hours: 0,
    last_studied: null
  },
  // Mathematics Progress
  {
    id: '8',
    topic_id: '16',
    topic_name: 'Algebra - Quadratic Equations',
    subject: 'mathematics',
    status: 'completed',
    learning_completed: true,
    practice_completed: true,
    quiz_passed: true,
    best_quiz_score: 86,
    time_spent_hours: 4.9,
    last_studied: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '9',
    topic_id: '21',
    topic_name: 'Calculus - Limits and Continuity',
    subject: 'mathematics',
    status: 'in_progress',
    learning_completed: true,
    practice_completed: false,
    quiz_passed: false,
    best_quiz_score: 0,
    time_spent_hours: 5.5,
    last_studied: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '10',
    topic_id: '27',
    topic_name: 'Trigonometry - Identities',
    subject: 'mathematics',
    status: 'not_started',
    learning_completed: false,
    practice_completed: false,
    quiz_passed: false,
    best_quiz_score: 0,
    time_spent_hours: 0,
    last_studied: null
  }
];

export const mockDailyPlan = {
  date: new Date().toISOString().split('T')[0],
  tasks: [
    {
      topic_id: '1',
      topic_name: 'Mechanics - Laws of Motion',
      subject: 'physics',
      task_type: 'learning',
      estimated_hours: 2,
      completed: false
    },
    {
      topic_id: '4',
      topic_name: 'Inorganic Chemistry - Periodic Table',
      subject: 'chemistry',
      task_type: 'practice',
      estimated_hours: 1.5,
      completed: false
    }
  ],
  total_planned_hours: 3.5,
  completed_hours: 0,
  is_completed: false
};

export const mockStreak = {
  study_streak: 0,
  quiz_streak: 0,
  challenge_streak: 0,
  formula_streak: 0,
  longest_study_streak: 5,
  longest_quiz_streak: 3,
  last_study_date: new Date().toISOString(),
  last_quiz_date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  streak_frozen: false
};

// Mock quizzes with questions
export const mockQuizzes = [
  {
    id: 'quiz_1',
    title: 'Laws of Motion',
    subject: 'physics',
    topic_id: '1',
    difficulty: 'medium',
    time_limit_minutes: 10,
    total_questions: 5,
    passing_score: 60,
    questions: [
      {
        id: 'q1',
        question: 'What is Newton\'s first law of motion?',
        options: [
          'An object at rest stays at rest unless acted upon by force',
          'Force equals mass times acceleration',
          'For every action there is an equal and opposite reaction',
          'The sum of forces equals zero'
        ],
        correct: 0,
        explanation: 'Newton\'s first law states that an object in motion stays in motion and an object at rest stays at rest unless acted upon by an external force.'
      },
      {
        id: 'q2',
        question: 'A 10 kg object is pushed with 50 N force on a frictionless surface. What is its acceleration?',
        options: ['2 m/s²', '5 m/s²', '10 m/s²', '50 m/s²'],
        correct: 1,
        explanation: 'Using F = ma, acceleration = 50 N / 10 kg = 5 m/s²'
      },
      {
        id: 'q3',
        question: 'What happens when two objects collide elastically with equal mass?',
        options: [
          'They stick together',
          'They exchange velocities',
          'They move in the same direction',
          'They stop completely'
        ],
        correct: 1,
        explanation: 'In an elastic collision between equal masses, the velocities are exchanged. If one object was moving and the other at rest, they exchange their velocities.'
      },
      {
        id: 'q4',
        question: 'What is the SI unit of force?',
        options: ['Joule', 'Newton', 'Watt', 'Pascal'],
        correct: 1,
        explanation: 'Newton (N) is the SI unit of force, defined as the force required to accelerate 1 kg at 1 m/s²'
      },
      {
        id: 'q5',
        question: 'A 5 kg mass is accelerating at 3 m/s². What force is applied?',
        options: ['8 N', '10 N', '15 N', '20 N'],
        correct: 2,
        explanation: 'F = ma = 5 kg × 3 m/s² = 15 N'
      }
    ]
  },
  {
    id: 'quiz_2',
    title: 'Electrostatics Basics',
    subject: 'physics',
    topic_id: '2',
    difficulty: 'easy',
    time_limit_minutes: 8,
    total_questions: 4,
    passing_score: 50,
    questions: [
      {
        id: 'q1',
        question: 'What is the SI unit of electric charge?',
        options: ['Ampere', 'Coulomb', 'Volt', 'Ohm'],
        correct: 1,
        explanation: 'Coulomb (C) is the SI unit of electric charge'
      },
      {
        id: 'q2',
        question: 'Like charges...',
        options: ['Attract', 'Repel', 'Have no force', 'Cancel out'],
        correct: 1,
        explanation: 'Like charges repel each other, while opposite charges attract'
      },
      {
        id: 'q3',
        question: 'What is Coulomb\'s law?',
        options: [
          'F = ma',
          'F = kq1q2/r²',
          'F = qE',
          'F = BIL'
        ],
        correct: 1,
        explanation: 'Coulomb\'s law states F = kq1q2/r², where k is Coulomb\'s constant'
      },
      {
        id: 'q4',
        question: 'Electric field is...',
        options: [
          'The same everywhere',
          'Force per unit charge',
          'Always positive',
          'Visible to eyes'
        ],
        correct: 1,
        explanation: 'Electric field is defined as the force per unit charge exerted on a test charge'
      }
    ]
  },
  {
    id: 'quiz_3',
    title: 'Organic Chemistry Basics',
    subject: 'chemistry',
    topic_id: '3',
    difficulty: 'medium',
    time_limit_minutes: 15,
    total_questions: 6,
    passing_score: 60,
    questions: [
      {
        id: 'q1',
        question: 'What is the general formula for alkanes?',
        options: ['CnH2n', 'CnH2n+2', 'CnH2n-2', 'CnHn'],
        correct: 1,
        explanation: 'Alkanes follow the formula CnH2n+2, where n is the number of carbon atoms'
      },
      {
        id: 'q2',
        question: 'What type of bond exists in hydrocarbons?',
        options: ['Ionic', 'Covalent', 'Metallic', 'Hydrogen'],
        correct: 1,
        explanation: 'Hydrocarbons contain covalent bonds between carbon atoms and between carbon and hydrogen'
      },
      {
        id: 'q3',
        question: 'What is the first member of the alkane series?',
        options: ['Ethane', 'Methane', 'Propane', 'Butane'],
        correct: 1,
        explanation: 'Methane (CH4) is the first and simplest alkane'
      },
      {
        id: 'q4',
        question: 'Benzene has how many carbon atoms?',
        options: ['4', '5', '6', '7'],
        correct: 2,
        explanation: 'Benzene (C6H6) is an aromatic compound with 6 carbon atoms in a ring'
      },
      {
        id: 'q5',
        question: 'What is an isomer?',
        options: [
          'Different elements',
          'Different atomic structure',
          'Compounds with same molecular formula but different arrangement',
          'A type of chemical bond'
        ],
        correct: 2,
        explanation: 'Isomers are compounds with the same molecular formula but different structural arrangements'
      },
      {
        id: 'q6',
        question: 'What functional group is -OH?',
        options: ['Aldehyde', 'Ether', 'Alcohol', 'Ketone'],
        correct: 2,
        explanation: 'The -OH group represents a hydroxyl group, which is characteristic of alcohols'
      }
    ]
  },
  {
    id: 'quiz_4',
    title: 'Periodic Table & Elements',
    subject: 'chemistry',
    topic_id: '4',
    difficulty: 'easy',
    time_limit_minutes: 10,
    total_questions: 5,
    passing_score: 60,
    questions: [
      {
        id: 'q1',
        question: 'How many elements are in the periodic table?',
        options: ['88', '98', '118', '128'],
        correct: 2,
        explanation: 'The periodic table currently contains 118 confirmed elements'
      },
      {
        id: 'q2',
        question: 'What is the atomic number of oxygen?',
        options: ['6', '7', '8', '9'],
        correct: 2,
        explanation: 'Oxygen has atomic number 8, with 8 protons'
      },
      {
        id: 'q3',
        question: 'Elements in the same group have similar...',
        options: ['Mass', 'Atomic number', 'Chemical properties', 'Electron configuration'],
        correct: 2,
        explanation: 'Elements in the same group (vertical column) have similar chemical properties'
      },
      {
        id: 'q4',
        question: 'What are noble gases?',
        options: [
          'Highly reactive metals',
          'Elements with full valence shell',
          'Radioactive elements',
          'Synthetic elements'
        ],
        correct: 1,
        explanation: 'Noble gases have a full valence electron shell, making them very stable and unreactive'
      },
      {
        id: 'q5',
        question: 'Hydrogen is in group...',
        options: ['1', '2', '13', '14'],
        correct: 0,
        explanation: 'Hydrogen is in Group 1 of the periodic table'
      }
    ]
  },
  {
    id: 'quiz_5',
    title: 'Basic Algebra',
    subject: 'mathematics',
    topic_id: '5',
    difficulty: 'easy',
    time_limit_minutes: 12,
    total_questions: 5,
    passing_score: 60,
    questions: [
      {
        id: 'q1',
        question: 'Solve: 2x + 5 = 13',
        options: ['x = 2', 'x = 3', 'x = 4', 'x = 5'],
        correct: 2,
        explanation: '2x + 5 = 13 → 2x = 8 → x = 4'
      },
      {
        id: 'q2',
        question: 'What is the solution to x² = 25?',
        options: ['x = 5', 'x = -5', 'x = ±5', 'x = 2.5'],
        correct: 2,
        explanation: 'x² = 25 has two solutions: x = 5 or x = -5'
      },
      {
        id: 'q3',
        question: 'What is 3² + 4²?',
        options: ['12', '24', '25', '49'],
        correct: 2,
        explanation: '3² + 4² = 9 + 16 = 25'
      },
      {
        id: 'q4',
        question: 'Factorize: x² - 9',
        options: ['(x-3)²', '(x+3)²', '(x-3)(x+3)', '(x-9)²'],
        correct: 2,
        explanation: 'x² - 9 = (x-3)(x+3), a difference of squares'
      },
      {
        id: 'q5',
        question: 'What is the quadratic formula?',
        options: [
          'x = b/a',
          'x = (-b ± √(b²-4ac))/2a',
          'x = a + b + c',
          'x = 4ac'
        ],
        correct: 1,
        explanation: 'The quadratic formula is x = (-b ± √(b²-4ac))/2a for solving ax² + bx + c = 0'
      }
    ]
  },
  {
    id: 'quiz_6',
    title: 'Calculus Fundamentals',
    subject: 'mathematics',
    topic_id: '6',
    difficulty: 'hard',
    time_limit_minutes: 15,
    total_questions: 5,
    passing_score: 60,
    questions: [
      {
        id: 'q1',
        question: 'What is the derivative of x³?',
        options: ['x²', '3x²', '3x', 'x³'],
        correct: 1,
        explanation: 'd/dx(x³) = 3x² by the power rule'
      },
      {
        id: 'q2',
        question: 'What is ∫2x dx?',
        options: ['2', 'x²', 'x² + C', '2x + C'],
        correct: 2,
        explanation: '∫2x dx = x² + C, where C is the constant of integration'
      },
      {
        id: 'q3',
        question: 'What is the derivative of sin(x)?',
        options: ['cos(x)', '-cos(x)', 'sin(x)', 'tan(x)'],
        correct: 0,
        explanation: 'd/dx(sin(x)) = cos(x)'
      },
      {
        id: 'q4',
        question: 'What is the limit of (1 + 1/n)^n as n→∞?',
        options: ['0', '1', 'e', 'infinity'],
        correct: 2,
        explanation: 'lim(n→∞) (1 + 1/n)^n = e (Euler\'s number ≈ 2.71828)'
      },
      {
        id: 'q5',
        question: 'What is the critical point of f(x) = x²?',
        options: ['x = 0', 'x = 1', 'x = -1', 'No critical point'],
        correct: 0,
        explanation: 'f\'(x) = 2x = 0 when x = 0, which is the critical point (minimum)'
      }
    ]
  }
];

// Mock quiz attempts
export const mockQuizAttempts = [
  {
    id: 'attempt_1',
    quiz_id: 'quiz_1',
    subject: 'physics',
    started_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    completed_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 10 * 60 * 1000).toISOString(),
    score: 85,
    total_questions: 5,
    correct_answers: 4,
    time_taken_minutes: 10,
    passed: true
  },
  {
    id: 'attempt_2',
    quiz_id: 'quiz_3',
    subject: 'chemistry',
    started_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    completed_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000 + 12 * 60 * 1000).toISOString(),
    score: 72,
    total_questions: 6,
    correct_answers: 4,
    time_taken_minutes: 12,
    passed: true
  }
];

// Service to initialize mock data in localStorage
export const initializeMockData = () => {
  try {
    localStorage.setItem('local_study_plan', JSON.stringify(mockStudyPlan));
    localStorage.setItem('local_topics', JSON.stringify(mockTopics));
    localStorage.setItem('local_topic_progress', JSON.stringify(mockTopicProgress));
    localStorage.setItem('local_daily_plan', JSON.stringify(mockDailyPlan));
    localStorage.setItem('local_streak', JSON.stringify(mockStreak));
    localStorage.setItem('local_quizzes', JSON.stringify(mockQuizzes));
    localStorage.setItem('local_quiz_attempts', JSON.stringify(mockQuizAttempts));
    return true;
  } catch (e) {
    console.error('Failed to initialize mock data:', e);
    return false;
  }
};

// Get mock data from localStorage
export const getMockData = (key) => {
  try {
    const data = localStorage.getItem(`local_${key}`);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.error(`Failed to get mock data for ${key}:`, e);
    return null;
  }
};
