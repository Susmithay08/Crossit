import * as THREE from 'three';
import {
  carFrontTexture, carBackTexture, carRightTexture, carLeftTexture,
  truckFrontTexture, truckRightTexture, truckLeftTexture,
} from './textures';

export const MIN_TILE = -8;
export const MAX_TILE = 8;
export const TILES_PER_ROW = MAX_TILE - MIN_TILE + 1;
export const TILE_SIZE = 42;

export function makeCamera(): THREE.OrthographicCamera {
  const size = 300;
  const ratio = window.innerWidth / window.innerHeight;
  const w = ratio < 1 ? size : size * ratio;
  const h = ratio < 1 ? size / ratio : size;
  const cam = new THREE.OrthographicCamera(w / -2, w / 2, h / 2, h / -2, 100, 900);
  cam.up.set(0, 0, 1);
  cam.position.set(300, -300, 300);
  cam.lookAt(0, 0, 0);
  return cam;
}

export function makeDirectionalLight(): THREE.DirectionalLight {
  const light = new THREE.DirectionalLight();
  light.position.set(-100, -100, 200);
  light.up.set(0, 0, 1);
  light.castShadow = true;
  light.shadow.mapSize.width = 2048;
  light.shadow.mapSize.height = 2048;
  light.shadow.camera.up.set(0, 0, 1);
  light.shadow.camera.left = -400;
  light.shadow.camera.right = 400;
  light.shadow.camera.top = 400;
  light.shadow.camera.bottom = -400;
  light.shadow.camera.near = 50;
  light.shadow.camera.far = 400;
  return light;
}

export function makeGrass(rowIndex: number): THREE.Group {
  const group = new THREE.Group();
  group.position.y = rowIndex * TILE_SIZE;

  const make = (color: number) =>
    new THREE.Mesh(
      new THREE.BoxGeometry(TILES_PER_ROW * TILE_SIZE, TILE_SIZE, 3),
      new THREE.MeshLambertMaterial({ color })
    );

  const mid = make(0xbaf455); mid.receiveShadow = true; group.add(mid);
  const left = make(0x99c846); left.position.x = -TILES_PER_ROW * TILE_SIZE; group.add(left);
  const right = make(0x99c846); right.position.x = TILES_PER_ROW * TILE_SIZE; group.add(right);
  return group;
}

export function makeRoad(rowIndex: number): THREE.Group {
  const group = new THREE.Group();
  group.position.y = rowIndex * TILE_SIZE;

  const make = (color: number) =>
    new THREE.Mesh(
      new THREE.PlaneGeometry(TILES_PER_ROW * TILE_SIZE, TILE_SIZE),
      new THREE.MeshLambertMaterial({ color })
    );

  const mid = make(0x454a59); mid.receiveShadow = true; group.add(mid);
  const left = make(0x393d49); left.position.x = -TILES_PER_ROW * TILE_SIZE; group.add(left);
  const right = make(0x393d49); right.position.x = TILES_PER_ROW * TILE_SIZE; group.add(right);
  return group;
}

export function makeTree(tileIndex: number, height: number): THREE.Group {
  const group = new THREE.Group();
  group.position.x = tileIndex * TILE_SIZE;

  const trunk = new THREE.Mesh(
    new THREE.BoxGeometry(15, 15, 20),
    new THREE.MeshLambertMaterial({ color: 0x4d2926, flatShading: true })
  );
  trunk.position.z = 10;
  group.add(trunk);

  const crown = new THREE.Mesh(
    new THREE.BoxGeometry(30, 30, height),
    new THREE.MeshLambertMaterial({ color: 0x7aa21d, flatShading: true })
  );
  crown.position.z = height / 2 + 20;
  crown.castShadow = true;
  crown.receiveShadow = true;
  group.add(crown);

  return group;
}

function makeWheel(x: number): THREE.Mesh {
  const wheel = new THREE.Mesh(
    new THREE.BoxGeometry(12, 33, 12),
    new THREE.MeshLambertMaterial({ color: 0x333333, flatShading: true })
  );
  wheel.position.x = x;
  wheel.position.z = 6;
  return wheel;
}

export function makeCar(tileIndex: number, direction: boolean, color: number): THREE.Group {
  const group = new THREE.Group();
  group.position.x = tileIndex * TILE_SIZE;
  if (!direction) group.rotation.z = Math.PI;

  const main = new THREE.Mesh(
    new THREE.BoxGeometry(60, 30, 15),
    new THREE.MeshLambertMaterial({ color, flatShading: true })
  );
  main.position.z = 12;
  main.castShadow = true;
  main.receiveShadow = true;
  group.add(main);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(33, 24, 12), [
    new THREE.MeshPhongMaterial({ color: 0xcccccc, flatShading: true, map: carBackTexture }),
    new THREE.MeshPhongMaterial({ color: 0xcccccc, flatShading: true, map: carFrontTexture }),
    new THREE.MeshPhongMaterial({ color: 0xcccccc, flatShading: true, map: carRightTexture }),
    new THREE.MeshPhongMaterial({ color: 0xcccccc, flatShading: true, map: carLeftTexture }),
    new THREE.MeshPhongMaterial({ color: 0xcccccc, flatShading: true }),
    new THREE.MeshPhongMaterial({ color: 0xcccccc, flatShading: true }),
  ]);
  cabin.position.x = -6;
  cabin.position.z = 25.5;
  cabin.castShadow = true;
  cabin.receiveShadow = true;
  group.add(cabin);

  group.add(makeWheel(18));
  group.add(makeWheel(-18));
  return group;
}

export function makeTruck(tileIndex: number, direction: boolean, color: number): THREE.Group {
  const group = new THREE.Group();
  group.position.x = tileIndex * TILE_SIZE;
  if (!direction) group.rotation.z = Math.PI;

  const cargo = new THREE.Mesh(
    new THREE.BoxGeometry(70, 35, 35),
    new THREE.MeshLambertMaterial({ color: 0xb4c6fc, flatShading: true })
  );
  cargo.position.x = -15;
  cargo.position.z = 25;
  cargo.castShadow = true;
  cargo.receiveShadow = true;
  group.add(cargo);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(30, 30, 30), [
    new THREE.MeshLambertMaterial({ color, flatShading: true, map: truckFrontTexture }),
    new THREE.MeshLambertMaterial({ color, flatShading: true }),
    new THREE.MeshLambertMaterial({ color, flatShading: true, map: truckLeftTexture }),
    new THREE.MeshLambertMaterial({ color, flatShading: true, map: truckRightTexture }),
    new THREE.MeshPhongMaterial({ color, flatShading: true }),
    new THREE.MeshPhongMaterial({ color, flatShading: true }),
  ]);
  cabin.position.x = 35;
  cabin.position.z = 20;
  cabin.castShadow = true;
  cabin.receiveShadow = true;
  group.add(cabin);

  group.add(makeWheel(37));
  group.add(makeWheel(5));
  group.add(makeWheel(-35));
  return group;
}

export function makePlayer(): THREE.Group {
  const container = new THREE.Group();
  const inner = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(15, 15, 20),
    new THREE.MeshLambertMaterial({ color: 'white', flatShading: true })
  );
  body.position.z = 10;
  body.castShadow = true;
  body.receiveShadow = true;
  inner.add(body);

  const cap = new THREE.Mesh(
    new THREE.BoxGeometry(2, 4, 2),
    new THREE.MeshLambertMaterial({ color: 0xf0619a, flatShading: true })
  );
  cap.position.z = 21;
  cap.castShadow = true;
  cap.receiveShadow = true;
  inner.add(cap);

  container.add(inner);
  return container;
}
