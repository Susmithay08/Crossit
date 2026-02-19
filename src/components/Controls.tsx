import React from 'react';
import type { Direction } from '../types/game';
import { loadSounds, playJump } from '../game/sounds';

interface ControlsProps {
  onMove: (dir: Direction) => void;
}

export const Controls: React.FC<ControlsProps> = ({ onMove }) => {
  const handle = (dir: Direction) => {
    loadSounds();
    playJump();
    onMove(dir);
  };

  return (
    <div className="controls">
      <div className="controls-grid">
        <button className="ctrl-btn ctrl-up" onClick={() => handle('forward')}>▲</button>
        <button className="ctrl-btn ctrl-left" onClick={() => handle('left')}>◀</button>
        <button className="ctrl-btn ctrl-down" onClick={() => handle('backward')}>▼</button>
        <button className="ctrl-btn ctrl-right" onClick={() => handle('right')}>▶</button>
      </div>
    </div>
  );
};