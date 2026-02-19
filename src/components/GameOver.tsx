import React from 'react';

interface GameOverProps {
  score: number;
  highScore: number;
  onRetry: () => void;
}

export const GameOver: React.FC<GameOverProps> = ({ score, highScore, onRetry }) => (
  <div className="gameover-overlay">
    <div className="gameover-box">
      <h1 className="gameover-title">GAME OVER</h1>
      <p className="gameover-score">Score: <span>{score}</span></p>
      {score >= highScore && score > 0 && (
        <p className="gameover-new-best">🏆 New Best!</p>
      )}
      <p className="gameover-best">Best: {highScore}</p>
      <button className="gameover-btn" onClick={onRetry}>RETRY</button>
    </div>
  </div>
);
