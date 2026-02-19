import * as THREE from 'three';

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function makeTexture(width: number, height: number, rects: Rect[]): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  rects.forEach((r) => ctx.fillRect(r.x, r.y, r.w, r.h));
  return new THREE.CanvasTexture(canvas);
}

export const carFrontTexture    = makeTexture(40, 80, [{ x: 0,  y: 10, w: 30, h: 60 }]);
export const carBackTexture     = makeTexture(40, 80, [{ x: 10, y: 10, w: 30, h: 60 }]);
export const carRightTexture    = makeTexture(110, 40, [{ x: 10, y: 0,  w: 50, h: 30 }, { x: 70, y: 0,  w: 30, h: 30 }]);
export const carLeftTexture     = makeTexture(110, 40, [{ x: 10, y: 10, w: 50, h: 30 }, { x: 70, y: 10, w: 30, h: 30 }]);
export const truckFrontTexture  = makeTexture(30, 30, [{ x: 5,  y: 0,  w: 10, h: 30 }]);
export const truckRightTexture  = makeTexture(25, 30, [{ x: 15, y: 5,  w: 10, h: 10 }]);
export const truckLeftTexture   = makeTexture(25, 30, [{ x: 15, y: 15, w: 10, h: 10 }]);
