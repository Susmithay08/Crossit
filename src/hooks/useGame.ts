import { useCallback, useEffect, useRef, useState } from 'react';
import { GameEngine } from '../game/GameEngine';
import { loadSounds, playJump } from '../game/sounds';
import type { Direction } from '../types/game';

export type GameStatus = 'idle' | 'playing' | 'dead';

export function useGame(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const engineRef = useRef<GameEngine | null>(null);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<GameStatus>('idle');
  const [highScore, setHighScore] = useState(() =>
    parseInt(localStorage.getItem('__crossy__highscore') ?? '0', 10)
  );

  const handleDeath = useCallback(() => {
    setStatus('dead');
    setScore((prev) => {
      if (prev > 0) {
        setHighScore((hs) => {
          const next = Math.max(hs, prev);
          localStorage.setItem('__crossy__highscore', String(next));
          return next;
        });
      }
      return prev;
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new GameEngine(canvas, setScore, handleDeath);
    engineRef.current = engine;
    engine.initGame();
    engine.startLoop();
    setStatus('playing');

    const handleKey = (e: KeyboardEvent) => {
      const map: Record<string, Direction> = {
        ArrowUp: 'forward',
        ArrowDown: 'backward',
        ArrowLeft: 'left',
        ArrowRight: 'right',
      };
      if (map[e.key]) {
        e.preventDefault();
        loadSounds();
        playJump();
        engineRef.current?.queueMove(map[e.key]);
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      engine.stopLoop();
      window.removeEventListener('keydown', handleKey);
    };
  }, [canvasRef, handleDeath]);

  const move = useCallback((dir: Direction) => {
    engineRef.current?.queueMove(dir);
  }, []);

  const restart = useCallback(() => {
    engineRef.current?.initGame();
    setScore(0);
    setStatus('playing');
  }, []);

  return { score, status, highScore, move, restart };
}