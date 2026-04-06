import React, { useEffect } from 'react';
import './Intro.css';

const Intro = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 4500); // 4.5 seconds for intro
    
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="intro-container">
      <div className="intro-content">
        <h1 className="intro-title">
          <span className="word word-1">Think</span>
          <span className="word word-2">Arena</span>
        </h1>
        <div className="intro-line"></div>
        <p className="intro-subtitle">think.guess.discover</p>
      </div>
      <div className="intro-particles"></div>
    </div>
  );
};

export default Intro;
