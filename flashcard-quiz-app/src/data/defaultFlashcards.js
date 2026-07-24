/**
 * Default sample flashcards seeded on first launch.
 * Covers all supported categories and difficulty levels.
 */
export const CATEGORIES = [
  'Programming',
  'Mathematics',
  'Science',
  'English',
  'History',
  'General Knowledge',
]

export const DIFFICULTIES = ['Easy', 'Medium', 'Hard']

export const defaultFlashcards = [
  {
    id: 'fc-001',
    question: 'What is React?',
    answer:
      'React is a JavaScript library for building user interfaces using reusable components.',
    category: 'Programming',
    difficulty: 'Easy',
    createdAt: '2026-01-10T10:00:00.000Z',
    updatedAt: '2026-01-10T10:00:00.000Z',
  },
  {
    id: 'fc-002',
    question: 'What does JSX stand for?',
    answer:
      'JSX stands for JavaScript XML. It lets you write HTML-like syntax inside JavaScript.',
    category: 'Programming',
    difficulty: 'Easy',
    createdAt: '2026-01-10T10:01:00.000Z',
    updatedAt: '2026-01-10T10:01:00.000Z',
  },
  {
    id: 'fc-003',
    question: 'What is the Virtual DOM?',
    answer:
      'The Virtual DOM is a lightweight in-memory representation of the real DOM that React uses to efficiently update the UI.',
    category: 'Programming',
    difficulty: 'Medium',
    createdAt: '2026-01-10T10:02:00.000Z',
    updatedAt: '2026-01-10T10:02:00.000Z',
  },
  {
    id: 'fc-004',
    question: 'What is a closure in JavaScript?',
    answer:
      'A closure is a function that remembers variables from its outer scope even after that outer function has finished executing.',
    category: 'Programming',
    difficulty: 'Hard',
    createdAt: '2026-01-10T10:03:00.000Z',
    updatedAt: '2026-01-10T10:03:00.000Z',
  },
  {
    id: 'fc-005',
    question: 'What is the Pythagorean theorem?',
    answer:
      'In a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides: a² + b² = c².',
    category: 'Mathematics',
    difficulty: 'Easy',
    createdAt: '2026-01-10T10:04:00.000Z',
    updatedAt: '2026-01-10T10:04:00.000Z',
  },
  {
    id: 'fc-006',
    question: 'What is the derivative of x²?',
    answer: 'The derivative of x² with respect to x is 2x.',
    category: 'Mathematics',
    difficulty: 'Medium',
    createdAt: '2026-01-10T10:05:00.000Z',
    updatedAt: '2026-01-10T10:05:00.000Z',
  },
  {
    id: 'fc-007',
    question: 'What is the quadratic formula?',
    answer:
      'For ax² + bx + c = 0, the solutions are x = (−b ± √(b² − 4ac)) / (2a).',
    category: 'Mathematics',
    difficulty: 'Hard',
    createdAt: '2026-01-10T10:06:00.000Z',
    updatedAt: '2026-01-10T10:06:00.000Z',
  },
  {
    id: 'fc-008',
    question: 'What is photosynthesis?',
    answer:
      'Photosynthesis is the process by which green plants convert sunlight, carbon dioxide, and water into glucose and oxygen.',
    category: 'Science',
    difficulty: 'Easy',
    createdAt: '2026-01-10T10:07:00.000Z',
    updatedAt: '2026-01-10T10:07:00.000Z',
  },
  {
    id: 'fc-009',
    question: 'What is Newton’s First Law of Motion?',
    answer:
      'An object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless acted upon by an external force.',
    category: 'Science',
    difficulty: 'Medium',
    createdAt: '2026-01-10T10:08:00.000Z',
    updatedAt: '2026-01-10T10:08:00.000Z',
  },
  {
    id: 'fc-010',
    question: 'What is the difference between DNA and RNA?',
    answer:
      'DNA is double-stranded and stores genetic information; RNA is usually single-stranded and helps translate that information into proteins.',
    category: 'Science',
    difficulty: 'Hard',
    createdAt: '2026-01-10T10:09:00.000Z',
    updatedAt: '2026-01-10T10:09:00.000Z',
  },
  {
    id: 'fc-011',
    question: 'What is a synonym?',
    answer: 'A synonym is a word that has the same or nearly the same meaning as another word.',
    category: 'English',
    difficulty: 'Easy',
    createdAt: '2026-01-10T10:10:00.000Z',
    updatedAt: '2026-01-10T10:10:00.000Z',
  },
  {
    id: 'fc-012',
    question: 'What is an oxymoron?',
    answer:
      'An oxymoron is a figure of speech that combines two contradictory terms, such as “deafening silence.”',
    category: 'English',
    difficulty: 'Medium',
    createdAt: '2026-01-10T10:11:00.000Z',
    updatedAt: '2026-01-10T10:11:00.000Z',
  },
  {
    id: 'fc-013',
    question: 'When did World War II end?',
    answer: 'World War II ended in 1945.',
    category: 'History',
    difficulty: 'Easy',
    createdAt: '2026-01-10T10:12:00.000Z',
    updatedAt: '2026-01-10T10:12:00.000Z',
  },
  {
    id: 'fc-014',
    question: 'Who was the first President of the United States?',
    answer: 'George Washington was the first President of the United States.',
    category: 'History',
    difficulty: 'Easy',
    createdAt: '2026-01-10T10:13:00.000Z',
    updatedAt: '2026-01-10T10:13:00.000Z',
  },
  {
    id: 'fc-015',
    question: 'What is the capital of Australia?',
    answer: 'Canberra is the capital of Australia.',
    category: 'General Knowledge',
    difficulty: 'Medium',
    createdAt: '2026-01-10T10:14:00.000Z',
    updatedAt: '2026-01-10T10:14:00.000Z',
  },
]

export const defaultProgress = {
  studiedToday: 0,
  studiedDate: null,
  correctlyReviewed: 0,
  studiedCardIds: [],
  studySessions: 0,
  lastStudiedAt: null,
}

export const defaultSettings = {
  confirmDelete: true,
  showHints: true,
}
