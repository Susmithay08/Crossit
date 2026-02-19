import type * as THREE from 'three';

export interface Position {
  currentRow: number;
  currentTile: number;
}

export type Direction = 'forward' | 'backward' | 'left' | 'right';

export type RowType = 'forest' | 'car' | 'truck';

export interface TreeData {
  tileIndex: number;
  height: number;
}

export interface VehicleData {
  initialTileIndex: number;
  color: number;
  ref?: THREE.Group;
}

export interface ForestRow {
  type: 'forest';
  trees: TreeData[];
}

export interface CarRow {
  type: 'car';
  direction: boolean;
  speed: number;
  vehicles: VehicleData[];
}

export interface TruckRow {
  type: 'truck';
  direction: boolean;
  speed: number;
  vehicles: VehicleData[];
}

export type RowData = ForestRow | CarRow | TruckRow;

export type GameStatus = 'idle' | 'playing' | 'dead';
