import React, { useState } from 'react';
import { X, Trophy, Target, TrendingUp, Zap, Edit3, Check, Star } from 'lucide-react';
import { saveProfile, getRank, RANKS } from '../services/ProfileStore';
import { useProfile } from '../hooks/useProfile';
import './Profile.css';

const BADGES = [
  { id: 'first_game',  icon: '🎮', label: 'First Game',   desc: 'Play your first game',     condition: (s) => s.gamesPlayed >= 1 },
  { id: 'lightning',   icon: '⚡', label: 'Lightning',    desc: 'Reach Level 10',            condition: (s) => s.bestLevel >= 10 },
  { id: 'high_roller', icon: '💰', label: 'High Roller',  desc: 'Score over 500 points',     condition: (s) => s.bestScore >= 500 },
  { id: 'scholar',     icon: '🎓', label: 'Scholar',      desc: 'Reach Level 25',            condition: (s) => s.bestLevel >= 25 },
  { id: 'veteran',     icon: '⚔️', label: 'Veteran',      desc: 'Play 10 games',             condition: (s) => s.gamesPlayed >= 10 },
  { id: 'sharp_mind',  icon: '🧠', label: 'Sharp Mind',   desc: '80%+ accuracy over 20 Qs', condition: (s) => (s.totalCorrect + s.totalWrong) >= 20 && (s.totalCorrect / (s.totalCorrect + s.totalWrong)) >= 0.8 },
  { id: 'elite',       icon: '👑', label: 'Elite',        desc: 'Reach Level 50',            condition: (s) => s.bestLevel >= 50 },
  { id: 'legend',      icon: '🌟', label: 'Legend',       desc: 'Reach Level 100',           condition: (s) => s.bestLevel >= 100 },
];

const RankStars = ({ rank }) => {
  return (
    <div className="rank-stars">
      {Array.from({ length: 6 }).map((_, i) => (
        <Star
          key={i}
          size={18}
          fill={i < rank.stars ? rank.color : 'transparent'}
          color={i < rank.stars ? rank.color : '#333'}
          style={{ filter: i < rank.stars ? `drop-shadow(0 0 4px ${rank.color})` : 'none', transition: 'all 0.3s' }}
        />
      ))}
    </div>
  );
};

const RankProgress = ({ bestLevel }) => {
  const currentRankIdx = RANKS.findIndex(r => getRank(bestLevel).label === r.label);
  const nextRank = RANKS[currentRankIdx + 1];
  if (!nextRank) return <p className="rank-maxed">🌟 Maximum Rank Achieved!</p>;
  const progress = ((bestLevel - RANKS[currentRankIdx].minLevel) / (nextRank.minLevel - RANKS[currentRankIdx].minLevel)) * 100;
  return (
    <div className="rank-progress-container">
      <div className="rank-progress-labels">
        <span style={{ color: RANKS[currentRankIdx].color }}>{RANKS[currentRankIdx].label}</span>
        <span style={{ color: nextRank.color }}>{nextRank.label} at Lvl {nextRank.minLevel}</span>
      </div>
      <div className="rank-progress-bar">
        <div className="rank-progress-fill" style={{ width: `${Math.min(progress, 100)}%`, background: `linear-gradient(90deg, ${RANKS[currentRankIdx].color}, ${nextRank.color})` }} />
      </div>
    </div>
  );
};

const ProfileModal = ({ isOpen, onClose }) => {
  const profile = useProfile();
  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState('');

  if (!isOpen || !profile) return null;

  const rank = getRank(profile.bestLevel || 0);
  const accuracy = (profile.totalCorrect + profile.totalWrong) > 0
    ? Math.round((profile.totalCorrect / (profile.totalCorrect + profile.totalWrong)) * 100)
    : 0;

  const earnedBadges = BADGES.filter(b => b.condition(profile));
  const lockedBadges  = BADGES.filter(b => !b.condition(profile));

  const handleEditSave = () => {
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    const updated = { ...profile, name: trimmed };
    saveProfile(updated);
    setEditing(false);
  };

  const startEdit = () => { setNameInput(profile.name); setEditing(true); };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="profile-modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>My Profile</h2>
          <button className="close-btn" onClick={onClose}><X size={24} /></button>
        </div>

        {/* Avatar + Rank */}
        <div className="profile-hero">
          <div className="profile-avatar" style={{ borderColor: rank.color, boxShadow: `0 0 30px ${rank.color}55` }}>
            {profile.name.charAt(0).toUpperCase()}
          </div>

          {editing ? (
            <div className="profile-name-edit">
              <input className="name-input" value={nameInput} onChange={e => setNameInput(e.target.value)} maxLength={20} autoFocus />
              <button className="icon-btn" onClick={handleEditSave}><Check size={18} /></button>
            </div>
          ) : (
            <div className="profile-name-row">
              <h3 className="profile-name">{profile.name}</h3>
              <button className="icon-btn" onClick={startEdit}><Edit3 size={16} /></button>
            </div>
          )}

          {/* Rank badge */}
          <div className="rank-badge-display" style={{ '--rank-color': rank.color }}>
            <span className="rank-emoji">{rank.emoji}</span>
            <span className="rank-label-text">{rank.label}</span>
          </div>
          <RankStars rank={rank} />
        </div>

        {/* Progress to next rank */}
        <RankProgress bestLevel={profile.bestLevel || 0} />

        {/* Stats */}
        <div className="profile-stats-row">
          <div className="profile-stat">
            <Trophy size={20} className="stat-icon violet" />
            <span className="profile-stat-value">{profile.bestScore}</span>
            <span className="profile-stat-label">Best Score</span>
          </div>
          <div className="profile-stat">
            <Target size={20} className="stat-icon maroon" />
            <span className="profile-stat-value">{profile.bestLevel}</span>
            <span className="profile-stat-label">Best Level</span>
          </div>
          <div className="profile-stat">
            <TrendingUp size={20} className="stat-icon green" />
            <span className="profile-stat-value">{accuracy}%</span>
            <span className="profile-stat-label">Accuracy</span>
          </div>
          <div className="profile-stat">
            <Zap size={20} className="stat-icon yellow" />
            <span className="profile-stat-value">{profile.gamesPlayed}</span>
            <span className="profile-stat-label">Games</span>
          </div>
        </div>

        {/* Badges */}
        <div className="badges-section">
          <h4 className="badges-title">Achievements ({earnedBadges.length}/{BADGES.length})</h4>
          <div className="badges-grid">
            {earnedBadges.map(b => (
              <div key={b.id} className="badge earned" title={b.desc}>
                <span className="badge-icon">{b.icon}</span>
                <span className="badge-label">{b.label}</span>
              </div>
            ))}
            {lockedBadges.map(b => (
              <div key={b.id} className="badge locked" title={b.desc}>
                <span className="badge-icon">🔒</span>
                <span className="badge-label">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
