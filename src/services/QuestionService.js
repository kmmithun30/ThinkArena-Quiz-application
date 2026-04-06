// QuestionService.js — session-aware picker with no-repeat guarantee
import { QUESTIONS } from './QuestionBank';

// Map levels 1–100 to tiers 1–5
const tierForLevel = (level) => {
  if (level <= 20)  return 1;
  if (level <= 40)  return 2;
  if (level <= 60)  return 3;
  if (level <= 80)  return 4;
  return 5;
};

// Session-level used set — reset when a new game starts
let usedIds = new Set();

export const resetSession = () => { usedIds = new Set(); };

export const getQuestionForLevel = (level) => {
  const tier = tierForLevel(level);
  const pool = QUESTIONS.filter(q => q.tier === tier && !usedIds.has(q.id));

  // Fallback: if all tier questions are used, draw from adjacent tiers
  const fallback = QUESTIONS.filter(q => !usedIds.has(q.id));
  const source = pool.length > 0 ? pool : fallback;

  if (source.length === 0) {
    // Edge case: everything used — clear used set and start fresh
    usedIds = new Set();
    return getQuestionForLevel(level);
  }

  const picked = source[Math.floor(Math.random() * source.length)];
  usedIds.add(picked.id);

  // Shuffle options, keep answer tagged
  const shuffled = [...picked.opts].sort(() => Math.random() - 0.5);

  return {
    id: picked.id,
    question: picked.q,
    category: picked.cat,
    options: shuffled,
    answer: picked.a,
    hints: picked.hints || [],
  };
};
