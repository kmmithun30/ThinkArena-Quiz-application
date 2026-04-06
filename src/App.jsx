import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import QuizBoard from './components/QuizBoard';
import GameOver from './components/GameOver';
import Intro from './components/Intro';
import SetupScreen from './components/SetupScreen';
import Celebration from './components/Celebration';
import SettingsModal from './components/SettingsModal';
import ProfileModal from './components/ProfileModal';
import { getQuestionForLevel, resetSession } from './services/QuestionService';
import { playCorrect, playWrong, playClick } from './services/SoundEngine';
import { loadProfile, recordAnswer, recordGameEnd, getRank } from './services/ProfileStore';
import { useProfile } from './hooks/useProfile';
import './App.css';

const MAX_SKIPS = 4;

function App() {
  const [theme, setTheme]       = useState('dark');
  const [mode, setMode]         = useState('pro');
  const [gameState, setGameState] = useState('intro');
  const [showCelebration, setShowCelebration] = useState(false);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [profileOpen,  setProfileOpen]  = useState(false);
  const [preferences,  setPreferences]  = useState({ timer: false, sound: true, autoAdvance: false });

  const [level,   setLevel]   = useState(1);
  const [score,   setScore]   = useState(0);
  const [strikes, setStrikes] = useState(0);
  const [skipsLeft, setSkipsLeft] = useState(MAX_SKIPS);

  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedAnswer,  setSelectedAnswer]  = useState(null);
  const [isCorrect,       setIsCorrect]       = useState(null);

  const profile = useProfile();

  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);
  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
  const sound = (fn) => { if (preferences.sound) fn(); };

  const handleIntroComplete = () => {
    setGameState(loadProfile() ? 'start' : 'setup');
  };

  const loadQuestion = useCallback((lvl = null) => {
    const q = getQuestionForLevel(lvl ?? level);
    setCurrentQuestion(q);
    setSelectedAnswer(null);
    setIsCorrect(null);
  }, [level]);

  useEffect(() => {
    if (gameState === 'playing') loadQuestion();
  }, [level, gameState]); // eslint-disable-line

  const startGame = () => {
    sound(playClick);
    resetSession();
    setLevel(1);
    setScore(0);
    setStrikes(0);
    setSkipsLeft(MAX_SKIPS);
    setShowCelebration(false);
    setGameState('playing');
  };

  const handleSkip = () => {
    if (skipsLeft <= 0 || selectedAnswer !== null) return;
    sound(playClick);
    setSkipsLeft(s => s - 1);
    loadQuestion();
  };

  const handleAnswer = (choice, answer) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(choice);
    const correct = choice === answer;
    setIsCorrect(correct);

    if (correct) sound(playCorrect); else sound(playWrong);

    const points = 10 + Math.floor(level * 0.8);
    recordAnswer(correct, correct ? points : 0, level);

    const delay = preferences.autoAdvance && correct ? 400 : 1200;

    setTimeout(() => {
      if (correct) {
        setScore(s => {
          const newScore = s + points;
          if (level >= 100) {
            recordGameEnd(newScore);
            setGameState('victory');
            setShowCelebration(true);
          } else {
            setLevel(l => l + 1);
          }
          return newScore;
        });
      } else {
        setScore(s => Math.max(0, s - 15));
        setStrikes(s => {
          const n = s + 1;
          if (n >= 3) {
            recordGameEnd(score);
            setGameState('over');
          } else {
            loadQuestion();
          }
          return n;
        });
      }
    }, delay);
  };

  const handleQuit = () => {
    sound(playClick);
    recordGameEnd(score);
    setGameState('start');
  };

  const handleLogout = () => {
    sound(playClick);
    if (gameState === 'playing') recordGameEnd(score);
    localStorage.removeItem('thinkArenaProfile');
    window.dispatchEvent(new CustomEvent('profileUpdated', { detail: null }));
    setLevel(1); setScore(0); setStrikes(0);
    setGameState('setup');
  };

  if (gameState === 'intro') return <Intro onComplete={handleIntroComplete} />;
  if (gameState === 'setup') return <SetupScreen onComplete={() => setGameState('start')} />;

  const rank = getRank(profile?.bestLevel || 0);

  return (
    <div className="app-container">
      <Header
        score={score}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenSettings={() => { sound(playClick); setSettingsOpen(true); }}
        onOpenProfile={() => { sound(playClick); setProfileOpen(true); }}
        onQuitGame={handleQuit}
        onLogout={handleLogout}
        isPlaying={gameState === 'playing'}
        profile={profile}
        rank={rank}
      />

      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} preferences={preferences} setPreferences={setPreferences} />
      <ProfileModal  isOpen={profileOpen}  onClose={() => setProfileOpen(false)} />

      {/* Confetti celebration overlays on top of everything */}
      {showCelebration && (
        <Celebration onClose={() => setShowCelebration(false)} />
      )}

      <main className="main-content">
        {gameState === 'playing' ? (
          <QuizBoard
            level={level}
            questionData={currentQuestion}
            handleAnswer={handleAnswer}
            selectedAnswer={selectedAnswer}
            isCorrect={isCorrect}
            strikes={strikes}
            skipsLeft={skipsLeft}
            onSkip={handleSkip}
          />
        ) : gameState === 'start' ? (
          <div className="overlay-screen">
            {profile && (
              <div className="welcome-banner">
                <span className="welcome-avatar">{profile.name.charAt(0).toUpperCase()}</span>
                <div>
                  <p className="welcome-greeting">Welcome back, <strong>{profile.name}</strong></p>
                  <div className="welcome-rank" style={{ color: rank.color }}>
                    {rank.emoji} {rank.label} · Best Level {profile.bestLevel}
                  </div>
                </div>
              </div>
            )}

            <h1 className="overlay-title">Think Arena</h1>
            <p className="overlay-subtitle">think.guess.discover</p>

            <div className="difficulty-section">
              <h3 className="difficulty-title">Select Difficulty</h3>
              <div className="difficulty-selector">
                {['beginner', 'amateur', 'pro', 'hard'].map(m => (
                  <button key={m} className={`diff-btn ${mode === m ? 'active' : ''}`}
                    onClick={() => { sound(playClick); setMode(m); }}>
                    {m.charAt(0).toUpperCase() + m.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <button className="primary-btn" onClick={startGame}>Enter Arena</button>
          </div>
        ) : (
          <GameOver
            isVictory={gameState === 'victory'}
            score={score}
            level={level}
            restart={startGame}
            mode={mode}
            setMode={setMode}
          />
        )}
      </main>
    </div>
  );
}

export default App;
