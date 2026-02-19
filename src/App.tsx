import React, { useRef } from 'react';
import { useGame } from './hooks/useGame';
import { HUD } from './components/HUD';
import { Controls } from './components/Controls';
import { GameOver } from './components/GameOver';

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { score, status, highScore, move, restart } = useGame(canvasRef);

  return (
    <div className="app">
      <canvas className="game" ref={canvasRef} />

      <HUD score={score} highScore={highScore} />
      <Controls onMove={move} />

      {status === 'dead' && (
        <GameOver score={score} highScore={highScore} onRetry={restart} />
      )}
    </div>
  );
}
