import * as THREE from 'three';
import {
  makeCamera, makeDirectionalLight, makeGrass, makeRoad,
  makeTree, makeCar, makeTruck, makePlayer,
  MIN_TILE, MAX_TILE, TILE_SIZE,
} from './sceneObjects';
import { generateRows } from './rowGenerator';
import type { RowData, Direction, Position } from '../types/game';

export type OnScoreChange = (score: number) => void;
export type OnDeath = () => void;

export class GameEngine {
  private scene: THREE.Scene;
  private camera: THREE.OrthographicCamera;
  private renderer: THREE.WebGLRenderer;
  private player: THREE.Group;
  private map: THREE.Group;
  private metadata: RowData[] = [];

  private position: Position = { currentRow: 0, currentTile: 0 };
  private movesQueue: Direction[] = [];
  private moveClock = new THREE.Clock(false);
  private animClock = new THREE.Clock();
  private rafId = 0;

  private onScoreChange: OnScoreChange;
  private onDeath: OnDeath;

  constructor(canvas: HTMLCanvasElement, onScoreChange: OnScoreChange, onDeath: OnDeath) {
    this.onScoreChange = onScoreChange;
    this.onDeath = onDeath;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, canvas });
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;

    // Scene
    this.scene = new THREE.Scene();
    this.map = new THREE.Group();
    this.player = makePlayer();

    const ambientLight = new THREE.AmbientLight();
    this.scene.add(ambientLight);

    const dirLight = makeDirectionalLight();
    dirLight.target = this.player;
    this.player.add(dirLight);

    this.camera = makeCamera();
    this.player.add(this.camera);

    this.scene.add(this.player);
    this.scene.add(this.map);

    window.addEventListener('resize', this.handleResize);
  }

  private handleResize = () => {
    const size = 300;
    const ratio = window.innerWidth / window.innerHeight;
    const w = ratio < 1 ? size : size * ratio;
    const h = ratio < 1 ? size / ratio : size;
    this.camera.left = w / -2;
    this.camera.right = w / 2;
    this.camera.top = h / 2;
    this.camera.bottom = h / -2;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  };

  initGame() {
    // Reset player
    this.player.position.x = 0;
    this.player.position.y = 0;
    this.player.children[0].position.z = 0;
    this.position = { currentRow: 0, currentTile: 0 };
    this.movesQueue = [];

    // Reset map
    this.metadata = [];
    this.map.remove(...this.map.children);
    for (let i = 0; i > -10; i--) {
      this.map.add(makeGrass(i));
    }
    this.addRows();
    this.onScoreChange(0);
  }

  private addRows() {
    const newRows = generateRows(20);
    const startIndex = this.metadata.length;
    this.metadata.push(...newRows);

    newRows.forEach((rowData, index) => {
      const rowIndex = startIndex + index + 1;

      if (rowData.type === 'forest') {
        const row = makeGrass(rowIndex);
        rowData.trees.forEach(({ tileIndex, height }) => {
          row.add(makeTree(tileIndex, height));
        });
        this.map.add(row);
      }

      if (rowData.type === 'car') {
        const row = makeRoad(rowIndex);
        rowData.vehicles.forEach((vehicle) => {
          const car = makeCar(vehicle.initialTileIndex, rowData.direction, vehicle.color);
          vehicle.ref = car;
          row.add(car);
        });
        this.map.add(row);
      }

      if (rowData.type === 'truck') {
        const row = makeRoad(rowIndex);
        rowData.vehicles.forEach((vehicle) => {
          const truck = makeTruck(vehicle.initialTileIndex, rowData.direction, vehicle.color);
          vehicle.ref = truck;
          row.add(truck);
        });
        this.map.add(row);
      }
    });
  }

  queueMove(direction: Direction) {
    const valid = this.endsUpInValidPosition(
      { rowIndex: this.position.currentRow, tileIndex: this.position.currentTile },
      [...this.movesQueue, direction]
    );
    if (valid) this.movesQueue.push(direction);
  }

  private endsUpInValidPosition(
    current: { rowIndex: number; tileIndex: number },
    moves: Direction[]
  ): boolean {
    const final = moves.reduce(
      (pos, dir) => {
        if (dir === 'forward') return { ...pos, rowIndex: pos.rowIndex + 1 };
        if (dir === 'backward') return { ...pos, rowIndex: pos.rowIndex - 1 };
        if (dir === 'left') return { ...pos, tileIndex: pos.tileIndex - 1 };
        if (dir === 'right') return { ...pos, tileIndex: pos.tileIndex + 1 };
        return pos;
      },
      current
    );

    if (
      final.rowIndex === -1 ||
      final.tileIndex === MIN_TILE - 1 ||
      final.tileIndex === MAX_TILE + 1
    ) return false;

    const finalRow = this.metadata[final.rowIndex - 1];
    if (
      finalRow?.type === 'forest' &&
      finalRow.trees.some((t) => t.tileIndex === final.tileIndex)
    ) return false;

    return true;
  }

  private stepCompleted() {
    const direction = this.movesQueue.shift();
    if (direction === 'forward') this.position.currentRow += 1;
    if (direction === 'backward') this.position.currentRow -= 1;
    if (direction === 'left') this.position.currentTile -= 1;
    if (direction === 'right') this.position.currentTile += 1;

    if (this.position.currentRow > this.metadata.length - 10) this.addRows();
    this.onScoreChange(this.position.currentRow);
  }

  private animatePlayer() {
    if (!this.movesQueue.length) return;
    if (!this.moveClock.running) this.moveClock.start();

    const stepTime = 0.2;
    const progress = Math.min(1, this.moveClock.getElapsedTime() / stepTime);

    const startX = this.position.currentTile * TILE_SIZE;
    const startY = this.position.currentRow * TILE_SIZE;
    let endX = startX, endY = startY;
    const move = this.movesQueue[0];
    if (move === 'left') endX -= TILE_SIZE;
    if (move === 'right') endX += TILE_SIZE;
    if (move === 'forward') endY += TILE_SIZE;
    if (move === 'backward') endY -= TILE_SIZE;

    this.player.position.x = THREE.MathUtils.lerp(startX, endX, progress);
    this.player.position.y = THREE.MathUtils.lerp(startY, endY, progress);
    (this.player.children[0] as THREE.Group).position.z = Math.sin(progress * Math.PI) * 8;

    let endRotation = 0;
    if (move === 'left') endRotation = Math.PI / 2;
    if (move === 'right') endRotation = -Math.PI / 2;
    if (move === 'backward') endRotation = Math.PI;
    (this.player.children[0] as THREE.Group).rotation.z = THREE.MathUtils.lerp(
      (this.player.children[0] as THREE.Group).rotation.z,
      endRotation,
      progress
    );

    if (progress >= 1) {
      this.stepCompleted();
      this.moveClock.stop();
    }
  }

  private animateVehicles() {
    const delta = this.animClock.getDelta();
    const beginningOfRow = (MIN_TILE - 2) * TILE_SIZE;
    const endOfRow = (MAX_TILE + 2) * TILE_SIZE;

    this.metadata.forEach((row) => {
      if (row.type !== 'car' && row.type !== 'truck') return;
      row.vehicles.forEach(({ ref }) => {
        if (!ref) return;
        if (row.direction) {
          ref.position.x = ref.position.x > endOfRow
            ? beginningOfRow
            : ref.position.x + row.speed * delta;
        } else {
          ref.position.x = ref.position.x < beginningOfRow
            ? endOfRow
            : ref.position.x - row.speed * delta;
        }
      });
    });
  }

  private hitTest() {
    const row = this.metadata[this.position.currentRow - 1];
    if (!row || (row.type !== 'car' && row.type !== 'truck')) return;

    const playerBox = new THREE.Box3().setFromObject(this.player);
    row.vehicles.forEach(({ ref }) => {
      if (!ref) return;
      const vehicleBox = new THREE.Box3().setFromObject(ref);
      if (playerBox.intersectsBox(vehicleBox)) {
        this.onDeath();
      }
    });
  }

  startLoop() {
    const animate = () => {
      this.rafId = requestAnimationFrame(animate);
      this.animateVehicles();
      this.animatePlayer();
      this.hitTest();
      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  stopLoop() {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.renderer.dispose();
  }
}
