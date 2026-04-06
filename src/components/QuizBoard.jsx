import React, { useState, useEffect } from 'react';
import { XCircle, Lightbulb, SkipForward, ChevronRight } from 'lucide-react';

const CATEGORY_LABELS = {
  math:        '🔢 Math',
  probability: '🎲 Probability',
  gk:          '🌍 General Knowledge',
  funny:       '😄 Funny',
  puzzle:      '🧩 Puzzle',
  application: '⚙️ Application',
};

const QuizBoard = ({
  level,
  questionData,
  handleAnswer,
  selectedAnswer,
  isCorrect,
  strikes,
  skipsLeft,
  onSkip,
}) => {
  const [hintLevel, setHintLevel] = useState(0); // 0=none shown, 1=hint1, 2=hint2, 3=hint3

  // Reset hints every time a new question loads
  useEffect(() => {
    setHintLevel(0);
  }, [questionData]);

  if (!questionData) return null;

  const hints = questionData.hints || [];
  const hasMoreHints = hintLevel < hints.length;
  const catLabel = CATEGORY_LABELS[questionData.category] || questionData.category;

  return (
    <div className="quiz-card">

      {/* ── Header row ───────────────────────────── */}
      <div className="quiz-header">
        <div className="level-badge">
          Level <span>{level}</span>/100
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{
            fontSize: '0.78rem', fontWeight: 700, padding: '0.3rem 0.75rem',
            background: 'var(--bg-tertiary)', borderRadius: 20, color: 'var(--text-secondary)',
            border: '1px solid rgba(255,255,255,0.06)', letterSpacing: '0.3px'
          }}>
            {catLabel}
          </span>

          <div className="strikes-container">
            {[1, 2, 3].map((i) => (
              <XCircle key={i} size={22} className={`strike ${strikes >= i ? 'active' : ''}`} />
            ))}
          </div>
        </div>
      </div>

      {/* ── Question ─────────────────────────────── */}
      <h2 className="question-text" style={{ marginBottom: '1rem' }}>
        {questionData.question}
      </h2>

      {/* ── Hints area ───────────────────────────── */}
      {hints.length > 0 && (
        <div className="hints-area">
          {/* Revealed hints */}
          {hints.slice(0, hintLevel).map((h, i) => (
            <div key={i} className="hint-bubble" style={{ animationDelay: `${i * 0.08}s` }}>
              <Lightbulb size={14} style={{ flexShrink: 0, color: 'var(--accent-violet-light)' }} />
              <span><strong>Hint {i + 1}:</strong> {h}</span>
            </div>
          ))}

          {/* Action row: show hint / next hint / skip */}
          {selectedAnswer === null && (
            <div className="hints-action-row">
              {hasMoreHints && (
                <button
                  className="diff-btn hint-btn"
                  onClick={() => setHintLevel(l => l + 1)}
                >
                  <Lightbulb size={14} />
                  {hintLevel === 0 ? 'Show Hint' : (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                      Next Hint <ChevronRight size={13} />
                      <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>({hintLevel}/{hints.length})</span>
                    </span>
                  )}
                </button>
              )}

              {skipsLeft > 0 && (
                <button
                  className="diff-btn"
                  style={{
                    padding: '0.35rem 0.9rem', fontSize: '0.85rem',
                    display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                    borderColor: 'var(--accent-maroon)', color: 'var(--accent-maroon-light)'
                  }}
                  onClick={onSkip}
                >
                  <SkipForward size={14} />
                  Skip <span style={{ opacity: 0.7, fontSize: '0.75rem' }}>({skipsLeft} left)</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* ── Options ──────────────────────────────── */}
      <div className="options-grid">
        {questionData.options.map((opt, index) => {
          let btnClass = 'option-btn';
          if (selectedAnswer === opt) {
            btnClass += isCorrect ? ' correct' : ' wrong';
          } else if (selectedAnswer !== null && opt === questionData.answer) {
            btnClass += ' correct';
          }
          return (
            <button
              key={index}
              className={btnClass}
              onClick={() => handleAnswer(opt, questionData.answer)}
              disabled={selectedAnswer !== null}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuizBoard;
