import React, { useState } from 'react';
import { Settings, Moon, Sun, Menu, LogOut, UserX } from 'lucide-react';

const Header = ({ score, theme, toggleTheme, onOpenSettings, onOpenProfile, onQuitGame, onLogout, isPlaying, profile, rank }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo">Think Arena</div>

      <div className="header-right">
        {/* Quit button shown only during gameplay */}
        {isPlaying && (
          <button
            className="diff-btn"
            style={{ padding: '0.4rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderColor: 'var(--accent-maroon)', color: 'var(--accent-maroon-light)' }}
            onClick={onQuitGame}
          >
            <LogOut size={16} />
            <span>Quit</span>
          </button>
        )}

        {/* Score chip */}
        <div className="score-display">
          <span>Score:</span>
          <span>{score}</span>
        </div>

        {/* Rank pill — always visible when profile exists */}
        {profile && rank && (
          <div
            className="header-rank-pill"
            style={{ '--rank-color': rank.color }}
            title={`${rank.label} — Best Level ${profile.bestLevel}`}
          >
            <span>{rank.emoji}</span>
            <span>{rank.label}</span>
          </div>
        )}

        {/* Avatar — clickable, opens profile */}
        {profile && (
          <button
            className="header-avatar"
            onClick={onOpenProfile}
            title="My Profile"
            style={rank ? { borderColor: rank.color, boxShadow: `0 0 12px ${rank.color}55` } : {}}
          >
            {profile.name.charAt(0).toUpperCase()}
          </button>
        )}

        {/* Hamburger menu */}
        <div style={{ position: 'relative' }}>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            onBlur={() => setTimeout(() => setMenuOpen(false), 200)}
          >
            <Menu size={24} />
          </button>

          {menuOpen && (
            <div className="dropdown-menu">
              <button className="menu-item" onClick={() => { onOpenProfile(); setMenuOpen(false); }}>
                <span style={{ fontSize: '1.1rem' }}>{rank?.emoji ?? '👤'}</span>
                <span>Profile</span>
              </button>
              <button className="menu-item" onClick={() => { onOpenSettings(); setMenuOpen(false); }}>
                <Settings size={18} />
                <span>Settings</span>
              </button>
              <button className="menu-item" onClick={toggleTheme}>
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </button>

              {/* Divider */}
              <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '0.4rem 0.5rem' }} />

              <button
                className="menu-item"
                style={{ color: 'var(--accent-maroon-light)' }}
                onClick={() => { setMenuOpen(false); onLogout(); }}
              >
                <UserX size={18} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
