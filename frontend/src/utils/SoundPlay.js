const STORAGE_KEY = 'sound-muted';

let muted = false;
try {
  muted = localStorage.getItem(STORAGE_KEY) === 'true';
} catch {
  // storage unavailable (private mode etc.) - default to sound on
}

const hoverSound = new Audio('/audios/uiclickeffect.mp3');
const clickSound = new Audio('/audios/mouseclick.mp3');
hoverSound.preload = 'auto';
clickSound.preload = 'auto';

function play(sound) {
  if (muted) return;
  sound.currentTime = 0;
  sound.play().catch(() => {
    // browsers block audio until the first user interaction - safe to ignore
  });
}

export const hoverAudio = () => play(hoverSound);
export const clickAudio = () => play(clickSound);
export const isMuted = () => muted;

export function setMuted(value) {
  muted = value;
  try {
    localStorage.setItem(STORAGE_KEY, String(value));
  } catch {
    // ignore
  }
  if (value) {
    // cut off anything that is mid-play
    [hoverSound, clickSound].forEach((s) => {
      s.pause();
      s.currentTime = 0;
    });
  }
}
