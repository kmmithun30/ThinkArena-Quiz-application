import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { initProfile } from '../services/ProfileStore';
import { getRank, RANKS } from '../services/ProfileStore';
import './Setup.css';

const SetupScreen = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) { setError('Please enter your name to continue.'); return; }
    initProfile(trimmed);
    onComplete();
  };

  return (
    <div className="setup-container">
      <div className="setup-card">
        <div className="setup-badge-row">
          {RANKS.map((r) => (
            <div key={r.label} className="rank-preview-badge" style={{ '--rank-color': r.color }}>
              <span>{r.emoji}</span>
              <span className="rank-preview-name">{r.label}</span>
            </div>
          ))}
        </div>

        <h1 className="setup-title">Welcome to<br /><span>Think Arena</span></h1>
        <p className="setup-subtitle">think.guess.discover</p>
        <p className="setup-desc">Enter your name to begin your journey. Your stats, rank, and achievements will be saved automatically as you play.</p>

        <form className="setup-form" onSubmit={handleSubmit}>
          <input
            className="setup-input"
            placeholder="Your name..."
            value={name}
            onChange={e => { setName(e.target.value); setError(''); }}
            maxLength={20}
            autoFocus
          />
          {error && <p className="setup-error">{error}</p>}
          <button className="primary-btn" type="submit" style={{ marginTop: '0.5rem', alignSelf: 'center' }}>
            Enter Arena <ArrowRight size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default SetupScreen;
