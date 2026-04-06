import React from 'react';
import { RotateCcw } from 'lucide-react';

const GameOver = ({ 
  isVictory, 
  score, 
  level, 
  restart, 
  mode, 
  setMode 
}) => {
  return (
    <div className="overlay-screen">
      <h1 className="overlay-title">
        {isVictory ? 'Arena Conquered!' : 'Game Over'}
      </h1>
      <p className="overlay-subtitle">
        {isVictory ? 'You are a true master of the Think Arena.' : 'You struck out. Better luck next time.'}
      </p>

      <div className="stats-grid">
        <div className="stat-box">
          <div className="stat-value level-val">{level}</div>
          <div className="stat-label">Levels</div>
        </div>
        <div className="stat-box">
          <div className="stat-value score-val">{score}</div>
          <div className="stat-label">Total Score</div>
        </div>
      </div>
      
      {!isVictory && (
        <div className="difficulty-section">
          <h3 className="difficulty-title">Select Difficulty</h3>
          <div className="difficulty-selector">
            {['beginner', 'amateur', 'pro', 'hard'].map((m) => (
              <button 
                key={m}
                className={`diff-btn ${mode === m ? 'active' : ''}`}
                onClick={() => setMode(m)}
              >
                {m.charAt(0).toUpperCase() + m.slice(1)}
              </button>
            ))}
          </div>
        </div>
      )}

      <button className="primary-btn" onClick={restart}>
        <RotateCcw size={20} />
        {isVictory ? 'Play Again' : 'Try Again'}
      </button>
    </div>
  );
};

export default GameOver;
