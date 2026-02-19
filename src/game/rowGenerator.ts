import * as THREE from 'three';
import type { RowData, ForestRow, CarRow, TruckRow } from '../types/game';
import { MIN_TILE, MAX_TILE } from './sceneObjects';

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateForestRow(): ForestRow {
  const occupied = new Set<number>();
  const trees = Array.from({ length: 4 }, () => {
    let tileIndex: number;
    do {
      tileIndex = THREE.MathUtils.randInt(MIN_TILE, MAX_TILE);
    } while (occupied.has(tileIndex));
    occupied.add(tileIndex);
    const height = randomElement([20, 45, 60]);
    return { tileIndex, height };
  });
  return { type: 'forest', trees };
}

function generateCarRow(): CarRow {
  const direction = randomElement([true, false]);
  const speed = randomElement([125, 156, 188]);
  const occupied = new Set<number>();
  const vehicles = Array.from({ length: 3 }, () => {
    let initialTileIndex: number;
    do {
      initialTileIndex = THREE.MathUtils.randInt(MIN_TILE, MAX_TILE);
    } while (occupied.has(initialTileIndex));
    occupied.add(initialTileIndex - 1);
    occupied.add(initialTileIndex);
    occupied.add(initialTileIndex + 1);
    const color = randomElement([0xa52523, 0xbdb638, 0x78b14b]);
    return { initialTileIndex, color };
  });
  return { type: 'car', direction, speed, vehicles };
}

function generateTruckRow(): TruckRow {
  const direction = randomElement([true, false]);
  const speed = randomElement([125, 156, 188]);
  const occupied = new Set<number>();
  const vehicles = Array.from({ length: 2 }, () => {
    let initialTileIndex: number;
    do {
      initialTileIndex = THREE.MathUtils.randInt(MIN_TILE, MAX_TILE);
    } while (occupied.has(initialTileIndex));
    [-2, -1, 0, 1, 2].forEach((o) => occupied.add(initialTileIndex + o));
    const color = randomElement([0xa52523, 0xbdb638, 0x78b14b]);
    return { initialTileIndex, color };
  });
  return { type: 'truck', direction, speed, vehicles };
}

export function generateRows(amount: number): RowData[] {
  return Array.from({ length: amount }, () => {
    const type = randomElement(['car', 'truck', 'forest'] as const);
    if (type === 'car') return generateCarRow();
    if (type === 'truck') return generateTruckRow();
    return generateForestRow();
  });
}
