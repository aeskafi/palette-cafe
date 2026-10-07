interface WebkitWindow extends Window {
  webkitAudioContext?: typeof AudioContext;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as WebkitWindow).webkitAudioContext;
  return AudioCtx ? new AudioCtx() : null;
}

export function playPageFlipSound(soundEnabled = true) {
  if (!soundEnabled || typeof window === 'undefined') return;
  try {
    const audioCtx = getAudioContext();
    if (!audioCtx) return;

    const bufferSize = audioCtx.sampleRate * 0.35; // 0.35s
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(600, audioCtx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(1400, audioCtx.currentTime + 0.25);
    filter.Q.setValueAtTime(2.0, audioCtx.currentTime);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.33);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    // Pitch rub
    const osc = audioCtx.createOscillator();
    const oscGain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(120, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(45, audioCtx.currentTime + 0.3);

    oscGain.gain.setValueAtTime(0, audioCtx.currentTime);
    oscGain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.05);
    oscGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);

    osc.connect(oscGain);
    oscGain.connect(audioCtx.destination);

    noise.start();
    osc.start();
    noise.stop(audioCtx.currentTime + 0.35);
    osc.stop(audioCtx.currentTime + 0.35);
  } catch (e) {
    console.warn("Audio Context error", e);
  }
}

export function playDingSound(soundEnabled = true) {
  if (!soundEnabled || typeof window === 'undefined') return;
  try {
    const audioCtx = getAudioContext();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, audioCtx.currentTime); // B5 note
    osc.frequency.exponentialRampToValueAtTime(493.88, audioCtx.currentTime + 0.6); // B4

    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.8);
  } catch (e) {
    console.warn("Ding sound failed", e);
  }
}

export function playClickSound(soundEnabled = true) {
  if (!soundEnabled || typeof window === 'undefined') return;
  try {
    const audioCtx = getAudioContext();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, audioCtx.currentTime);

    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.06, audioCtx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.08);
  } catch (e) {
    console.warn("Click sound failed", e);
  }
}
