import React from 'react';
import { X, Volume2, VolumeX, Clock, FastForward } from 'lucide-react';
import './Settings.css';

const SettingsModal = ({ isOpen, onClose, preferences, setPreferences }) => {
  if (!isOpen) return null;

  const togglePref = (key) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Arena Settings</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        <div className="settings-list">
          <div className="setting-item">
            <div className="setting-info">
              <Clock size={20} className="setting-icon violet-icon" />
              <div>
                <h3>Enable Timer</h3>
                <p>Adds a time limit to each question.</p>
              </div>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={preferences.timer} 
                onChange={() => togglePref('timer')} 
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              {preferences.sound ? 
                <Volume2 size={20} className="setting-icon maroon-icon" /> : 
                <VolumeX size={20} className="setting-icon subdued-icon" />
              }
              <div>
                <h3>Sound & Haptics</h3>
                <p>Provides auditory and physical feedback.</p>
              </div>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={preferences.sound} 
                onChange={() => togglePref('sound')} 
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <FastForward size={20} className="setting-icon violet-icon" />
              <div>
                <h3>Auto-Advance</h3>
                <p>Skip the delay after a correct answer.</p>
              </div>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={preferences.autoAdvance} 
                onChange={() => togglePref('autoAdvance')} 
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
