import React from 'react';

interface HUDProps {
  score: number;
  highScore: number;
}

export const HUD: React.FC<HUDProps> = ({ score, highScore }) => (
  <div className="hud">
    <div className="hud-score">{score}</div>
    <div className="hud-best">BEST: {highScore}</div>
  </div>
);
