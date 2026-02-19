const pool: HTMLAudioElement[] = [];
let loaded = false;

export function loadSounds() {
    if (loaded) return;
    loaded = true;
    for (let i = 0; i < 5; i++) {
        const a = new Audio('/sounds/jump.wav');
        a.volume = 0.5;
        pool.push(a);
    }
}

export function playJump() {
    const audio = pool.find((a) => a.paused || a.ended) ?? pool[0];
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => { });
}