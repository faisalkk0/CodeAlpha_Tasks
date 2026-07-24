/**
 * Local quote library — 100+ quotes across 10 categories.
 * Used as primary data and as fallback when the API is unavailable.
 */

export const CATEGORIES = [
  'Motivation',
  'Success',
  'Life',
  'Happiness',
  'Education',
  'Love',
  'Business',
  'Technology',
  'Friendship',
  'Wisdom',
]

export const quotes = [
  // Motivation
  { id: 1, quote: 'The only way to do great work is to love what you do.', author: 'Steve Jobs', category: 'Motivation' },
  { id: 2, quote: 'It does not matter how slowly you go as long as you do not stop.', author: 'Confucius', category: 'Motivation' },
  { id: 3, quote: 'Believe you can and you\'re halfway there.', author: 'Theodore Roosevelt', category: 'Motivation' },
  { id: 4, quote: 'Your limitation—it\'s only your imagination.', author: 'Unknown', category: 'Motivation' },
  { id: 5, quote: 'Push yourself, because no one else is going to do it for you.', author: 'Unknown', category: 'Motivation' },
  { id: 6, quote: 'Great things never come from comfort zones.', author: 'Unknown', category: 'Motivation' },
  { id: 7, quote: 'Dream it. Wish it. Do it.', author: 'Unknown', category: 'Motivation' },
  { id: 8, quote: 'Success doesn\'t just find you. You have to go out and get it.', author: 'Unknown', category: 'Motivation' },
  { id: 9, quote: 'The harder you work for something, the greater you\'ll feel when you achieve it.', author: 'Unknown', category: 'Motivation' },
  { id: 10, quote: 'Don\'t stop when you\'re tired. Stop when you\'re done.', author: 'Unknown', category: 'Motivation' },

  // Success
  { id: 11, quote: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', author: 'Winston Churchill', category: 'Success' },
  { id: 12, quote: 'Success usually comes to those who are too busy to be looking for it.', author: 'Henry David Thoreau', category: 'Success' },
  { id: 13, quote: 'The secret of success is to do the common thing uncommonly well.', author: 'John D. Rockefeller Jr.', category: 'Success' },
  { id: 14, quote: 'I find that the harder I work, the more luck I seem to have.', author: 'Thomas Jefferson', category: 'Success' },
  { id: 15, quote: 'Opportunities don\'t happen. You create them.', author: 'Chris Grosser', category: 'Success' },
  { id: 16, quote: 'Don\'t be afraid to give up the good to go for the great.', author: 'John D. Rockefeller', category: 'Success' },
  { id: 17, quote: 'I never dreamed about success. I worked for it.', author: 'Estée Lauder', category: 'Success' },
  { id: 18, quote: 'Success is walking from failure to failure with no loss of enthusiasm.', author: 'Winston Churchill', category: 'Success' },
  { id: 19, quote: 'The way to get started is to quit talking and begin doing.', author: 'Walt Disney', category: 'Success' },
  { id: 20, quote: 'If you really look closely, most overnight successes took a long time.', author: 'Steve Jobs', category: 'Success' },

  // Life
  { id: 21, quote: 'In the middle of every difficulty lies opportunity.', author: 'Albert Einstein', category: 'Life' },
  { id: 22, quote: 'Life is what happens when you\'re busy making other plans.', author: 'John Lennon', category: 'Life' },
  { id: 23, quote: 'The purpose of our lives is to be happy.', author: 'Dalai Lama', category: 'Life' },
  { id: 24, quote: 'Get busy living or get busy dying.', author: 'Stephen King', category: 'Life' },
  { id: 25, quote: 'You only live once, but if you do it right, once is enough.', author: 'Mae West', category: 'Life' },
  { id: 26, quote: 'Many of life\'s failures are people who did not realize how close they were to success when they gave up.', author: 'Thomas Edison', category: 'Life' },
  { id: 27, quote: 'If you want to live a happy life, tie it to a goal, not to people or things.', author: 'Albert Einstein', category: 'Life' },
  { id: 28, quote: 'Never let the fear of striking out keep you from playing the game.', author: 'Babe Ruth', category: 'Life' },
  { id: 29, quote: 'Life is either a daring adventure or nothing at all.', author: 'Helen Keller', category: 'Life' },
  { id: 30, quote: 'The biggest adventure you can take is to live the life of your dreams.', author: 'Oprah Winfrey', category: 'Life' },

  // Happiness
  { id: 31, quote: 'Happiness is not something ready-made. It comes from your own actions.', author: 'Dalai Lama', category: 'Happiness' },
  { id: 32, quote: 'The most important thing is to enjoy your life—to be happy—it\'s all that matters.', author: 'Audrey Hepburn', category: 'Happiness' },
  { id: 33, quote: 'Happiness depends upon ourselves.', author: 'Aristotle', category: 'Happiness' },
  { id: 34, quote: 'For every minute you are angry you lose sixty seconds of happiness.', author: 'Ralph Waldo Emerson', category: 'Happiness' },
  { id: 35, quote: 'Happiness is when what you think, what you say, and what you do are in harmony.', author: 'Mahatma Gandhi', category: 'Happiness' },
  { id: 36, quote: 'The happiness of your life depends upon the quality of your thoughts.', author: 'Marcus Aurelius', category: 'Happiness' },
  { id: 37, quote: 'Be happy for this moment. This moment is your life.', author: 'Omar Khayyam', category: 'Happiness' },
  { id: 38, quote: 'Happiness is not by chance, but by choice.', author: 'Jim Rohn', category: 'Happiness' },
  { id: 39, quote: 'The secret of happiness is not in doing what one likes, but in liking what one does.', author: 'James M. Barrie', category: 'Happiness' },
  { id: 40, quote: 'Count your age by friends, not years. Count your life by smiles, not tears.', author: 'John Lennon', category: 'Happiness' },

  // Education
  { id: 41, quote: 'Education is the most powerful weapon which you can use to change the world.', author: 'Nelson Mandela', category: 'Education' },
  { id: 42, quote: 'The beautiful thing about learning is that no one can take it away from you.', author: 'B.B. King', category: 'Education' },
  { id: 43, quote: 'Live as if you were to die tomorrow. Learn as if you were to live forever.', author: 'Mahatma Gandhi', category: 'Education' },
  { id: 44, quote: 'An investment in knowledge pays the best interest.', author: 'Benjamin Franklin', category: 'Education' },
  { id: 45, quote: 'The more that you read, the more things you will know. The more that you learn, the more places you\'ll go.', author: 'Dr. Seuss', category: 'Education' },
  { id: 46, quote: 'Education is not the filling of a pail, but the lighting of a fire.', author: 'W.B. Yeats', category: 'Education' },
  { id: 47, quote: 'Develop a passion for learning. If you do, you will never cease to grow.', author: 'Anthony J. D\'Angelo', category: 'Education' },
  { id: 48, quote: 'The only person who is educated is the one who has learned how to learn and change.', author: 'Carl Rogers', category: 'Education' },
  { id: 49, quote: 'Learning never exhausts the mind.', author: 'Leonardo da Vinci', category: 'Education' },
  { id: 50, quote: 'Tell me and I forget. Teach me and I remember. Involve me and I learn.', author: 'Benjamin Franklin', category: 'Education' },

  // Love
  { id: 51, quote: 'Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.', author: 'Lao Tzu', category: 'Love' },
  { id: 52, quote: 'Love is composed of a single soul inhabiting two bodies.', author: 'Aristotle', category: 'Love' },
  { id: 53, quote: 'Where there is love there is life.', author: 'Mahatma Gandhi', category: 'Love' },
  { id: 54, quote: 'The best thing to hold onto in life is each other.', author: 'Audrey Hepburn', category: 'Love' },
  { id: 55, quote: 'We are most alive when we\'re in love.', author: 'John Updike', category: 'Love' },
  { id: 56, quote: 'Love isn\'t something you find. Love is something that finds you.', author: 'Loretta Young', category: 'Love' },
  { id: 57, quote: 'To love and be loved is to feel the sun from both sides.', author: 'David Viscott', category: 'Love' },
  { id: 58, quote: 'Love recognizes no barriers. It jumps hurdles, leaps fences, penetrates walls to arrive at its destination full of hope.', author: 'Maya Angelou', category: 'Love' },
  { id: 59, quote: 'The giving of love is an education in itself.', author: 'Eleanor Roosevelt', category: 'Love' },
  { id: 60, quote: 'There is only one happiness in this life, to love and be loved.', author: 'George Sand', category: 'Love' },

  // Business
  { id: 61, quote: 'Your most unhappy customers are your greatest source of learning.', author: 'Bill Gates', category: 'Business' },
  { id: 62, quote: 'The best way to predict the future is to create it.', author: 'Peter Drucker', category: 'Business' },
  { id: 63, quote: 'Done is better than perfect.', author: 'Sheryl Sandberg', category: 'Business' },
  { id: 64, quote: 'If you\'re not embarrassed by the first version of your product, you\'ve launched too late.', author: 'Reid Hoffman', category: 'Business' },
  { id: 65, quote: 'Ideas are easy. Implementation is hard.', author: 'Guy Kawasaki', category: 'Business' },
  { id: 66, quote: 'Make every detail perfect and limit the number of details to perfect.', author: 'Jack Dorsey', category: 'Business' },
  { id: 67, quote: 'Risk more than others think is safe. Dream more than others think is practical.', author: 'Howard Schultz', category: 'Business' },
  { id: 68, quote: 'Chase the vision, not the money; the money will end up following you.', author: 'Tony Hsieh', category: 'Business' },
  { id: 69, quote: 'A business that makes nothing but money is a poor business.', author: 'Henry Ford', category: 'Business' },
  { id: 70, quote: 'Don\'t worry about failure; you only have to be right once.', author: 'Drew Houston', category: 'Business' },

  // Technology
  { id: 71, quote: 'Any sufficiently advanced technology is indistinguishable from magic.', author: 'Arthur C. Clarke', category: 'Technology' },
  { id: 72, quote: 'Technology is best when it brings people together.', author: 'Matt Mullenweg', category: 'Technology' },
  { id: 73, quote: 'The advance of technology is based on making it fit in so that you don\'t really even notice it.', author: 'Bill Gates', category: 'Technology' },
  { id: 74, quote: 'It has become appallingly obvious that our technology has exceeded our humanity.', author: 'Albert Einstein', category: 'Technology' },
  { id: 75, quote: 'The great growling engine of change — technology.', author: 'Alvin Toffler', category: 'Technology' },
  { id: 76, quote: 'First, solve the problem. Then, write the code.', author: 'John Johnson', category: 'Technology' },
  { id: 77, quote: 'Talk is cheap. Show me the code.', author: 'Linus Torvalds', category: 'Technology' },
  { id: 78, quote: 'Software is a great combination between artistry and engineering.', author: 'Bill Gates', category: 'Technology' },
  { id: 79, quote: 'The computer was born to solve problems that did not exist before.', author: 'Bill Gates', category: 'Technology' },
  { id: 80, quote: 'Innovation distinguishes between a leader and a follower.', author: 'Steve Jobs', category: 'Technology' },

  // Friendship
  { id: 81, quote: 'A real friend is one who walks in when the rest of the world walks out.', author: 'Walter Winchell', category: 'Friendship' },
  { id: 82, quote: 'Friendship is the only cement that will ever hold the world together.', author: 'Woodrow Wilson', category: 'Friendship' },
  { id: 83, quote: 'A friend is someone who knows all about you and still loves you.', author: 'Elbert Hubbard', category: 'Friendship' },
  { id: 84, quote: 'True friends are never apart, maybe in distance but never in heart.', author: 'Helen Keller', category: 'Friendship' },
  { id: 85, quote: 'Friendship is born at that moment when one person says to another, What! You too? I thought I was the only one.', author: 'C.S. Lewis', category: 'Friendship' },
  { id: 86, quote: 'Good friends are like stars. You don\'t always see them, but you know they\'re always there.', author: 'Christy Evans', category: 'Friendship' },
  { id: 87, quote: 'A single rose can be my garden… a single friend, my world.', author: 'Leo Buscaglia', category: 'Friendship' },
  { id: 88, quote: 'Friends are the siblings God never gave us.', author: 'Mencius', category: 'Friendship' },
  { id: 89, quote: 'There is nothing on this earth more to be prized than true friendship.', author: 'Thomas Aquinas', category: 'Friendship' },
  { id: 90, quote: 'Walking with a friend in the dark is better than walking alone in the light.', author: 'Helen Keller', category: 'Friendship' },

  // Wisdom
  { id: 91, quote: 'The only true wisdom is in knowing you know nothing.', author: 'Socrates', category: 'Wisdom' },
  { id: 92, quote: 'Knowing yourself is the beginning of all wisdom.', author: 'Aristotle', category: 'Wisdom' },
  { id: 93, quote: 'The journey of a thousand miles begins with one step.', author: 'Lao Tzu', category: 'Wisdom' },
  { id: 94, quote: 'Turn your wounds into wisdom.', author: 'Oprah Winfrey', category: 'Wisdom' },
  { id: 95, quote: 'Wisdom is not a product of schooling but of the lifelong attempt to acquire it.', author: 'Albert Einstein', category: 'Wisdom' },
  { id: 96, quote: 'The wise man does at once what the fool does finally.', author: 'Niccolò Machiavelli', category: 'Wisdom' },
  { id: 97, quote: 'Patience is the companion of wisdom.', author: 'Saint Augustine', category: 'Wisdom' },
  { id: 98, quote: 'It is the mark of an educated mind to be able to entertain a thought without accepting it.', author: 'Aristotle', category: 'Wisdom' },
  { id: 99, quote: 'Do not go where the path may lead, go instead where there is no path and leave a trail.', author: 'Ralph Waldo Emerson', category: 'Wisdom' },
  { id: 100, quote: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.', author: 'Aristotle', category: 'Wisdom' },

  // Extra quotes for richness
  { id: 101, quote: 'What you get by achieving your goals is not as important as what you become by achieving your goals.', author: 'Zig Ziglar', category: 'Motivation' },
  { id: 102, quote: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt', category: 'Motivation' },
  { id: 103, quote: 'Don\'t watch the clock; do what it does. Keep going.', author: 'Sam Levenson', category: 'Success' },
  { id: 104, quote: 'Strive not to be a success, but rather to be of value.', author: 'Albert Einstein', category: 'Success' },
  { id: 105, quote: 'Life isn\'t about finding yourself. Life is about creating yourself.', author: 'George Bernard Shaw', category: 'Life' },
  { id: 106, quote: 'Spread love everywhere you go. Let no one ever come to you without leaving happier.', author: 'Mother Teresa', category: 'Happiness' },
  { id: 107, quote: 'The expert in anything was once a beginner.', author: 'Helen Hayes', category: 'Education' },
  { id: 108, quote: 'Love all, trust a few, do wrong to none.', author: 'William Shakespeare', category: 'Love' },
  { id: 109, quote: 'Customers will never love a company until the employees love it first.', author: 'Simon Sinek', category: 'Business' },
  { id: 110, quote: 'The Internet is becoming the town square for the global village of tomorrow.', author: 'Bill Gates', category: 'Technology' },
]

export default quotes
