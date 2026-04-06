// ProfileStore.js
// A centralized, localStorage-backed profile store.
// Saves after every answer — no game-end dependency.

const KEY = 'thinkArenaProfile';

export const DEFAULT_PROFILE = {
  name: '',          // empty = first-time user
  gamesPlayed: 0,
  bestScore: 0,
  bestLevel: 0,
  totalCorrect: 0,
  totalWrong: 0,
  totalPointsEarned: 0,
  createdAt: null,
  lastPlayedAt: null,
};

export const RANKS = [
  { label: 'Rookie',   minLevel: 0,  stars: 1, color: '#9ca3af', emoji: '🌱' },
  { label: 'Bronze',   minLevel: 5,  stars: 2, color: '#b45309', emoji: '🥉' },
  { label: 'Silver',   minLevel: 15, stars: 3, color: '#6b7280', emoji: '🥈' },
  { label: 'Gold',     minLevel: 30, stars: 4, color: '#d97706', emoji: '🥇' },
  { label: 'Platinum', minLevel: 55, stars: 5, color: '#7c3aed', emoji: '💎' },
  { label: 'Legend',   minLevel: 100, stars: 6, color: '#f59e0b', emoji: '👑' },
];

export const getRank = (bestLevel) => {
  let rank = RANKS[0];
  for (const r of RANKS) {
    if (bestLevel >= r.minLevel) rank = r;
    else break;
  }
  return rank;
};

export const loadProfile = () => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULT_PROFILE, ...JSON.parse(raw) } : null;
  } catch { return null; }
};

export const saveProfile = (data) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
    // Fire a custom event so any component can react to profile changes
    window.dispatchEvent(new CustomEvent('profileUpdated', { detail: data }));
  } catch {}
};

export const initProfile = (name) => {
  const profile = {
    ...DEFAULT_PROFILE,
    name,
    createdAt: new Date().toISOString(),
    lastPlayedAt: new Date().toISOString(),
  };
  saveProfile(profile);
  return profile;
};

// Called after every answer — saves immediately
export const recordAnswer = (correct, points, currentLevel) => {
  const profile = loadProfile() || { ...DEFAULT_PROFILE };
  const updated = {
    ...profile,
    bestLevel: Math.max(profile.bestLevel || 0, currentLevel),
    totalCorrect: (profile.totalCorrect || 0) + (correct ? 1 : 0),
    totalWrong: (profile.totalWrong || 0) + (correct ? 0 : 1),
    totalPointsEarned: (profile.totalPointsEarned || 0) + (correct ? points : 0),
    lastPlayedAt: new Date().toISOString(),
  };
  saveProfile(updated);
  return updated;
};

// Called at game end (win or lose)
export const recordGameEnd = (finalScore) => {
  const profile = loadProfile() || { ...DEFAULT_PROFILE };
  const updated = {
    ...profile,
    gamesPlayed: (profile.gamesPlayed || 0) + 1,
    bestScore: Math.max(profile.bestScore || 0, finalScore),
    lastPlayedAt: new Date().toISOString(),
  };
  saveProfile(updated);
  return updated;
};
