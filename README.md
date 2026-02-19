#  CrossIT

A 3D cross it browser game built with **React + TypeScript + Vite + Three.js**.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-r160-black?logo=three.js)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite)

---

## 📸 Preview

![Cross It Preview](./Live.png)

Play it here : https://crossit-bysush.vercel.app/

## 🚀 Getting Started

```bash
npm install
npm run dev
```

---

## 🕹️ Controls

| Action | Keyboard | Mobile |
|--------|----------|--------|
| Move Forward | ↑ Arrow | ▲ Button |
| Move Backward | ↓ Arrow | ▼ Button |
| Move Left | ← Arrow | ◀ Button |
| Move Right | → Arrow | ▶ Button |

---

## 🏗️ Architecture

```
src/
├── components/
│   ├── Controls.tsx     # D-pad buttons
│   ├── HUD.tsx          # Score display
│   └── GameOver.tsx     # Game over overlay
├── game/
│   ├── GameEngine.ts    # Three.js scene, game loop, physics
│   ├── sceneObjects.ts  # Camera, lights, player, vehicles, terrain
│   ├── rowGenerator.ts  # Procedural row/lane generation
│   └── textures.ts      # Canvas-based car/truck textures
├── hooks/
│   └── useGame.ts       # Bridge: engine callbacks → React state
├── types/
│   └── game.ts          # TypeScript interfaces & types
└── styles/
    └── index.css        # Game UI styles
```

---

## 📦 Tech Stack

- **React 18** — UI layer (HUD, menus, controls)
- **TypeScript 5** — Full type safety
- **Three.js r160** — 3D rendering with WebGL
- **Vite 5** — Build tool

---

Made with React + Three.js + TypeScript
