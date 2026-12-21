import type { ToneType } from './types';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function suspendAudio() {
  if (audioCtx && audioCtx.state === 'running') {
    void audioCtx.suspend().catch(() => {});
  }
}

export function playTestTone(tone: ToneType, volume: number, muted: boolean) {
  if (muted) return;
  const peak = (Math.max(0, Math.min(100, volume)) / 100) * 0.28;
  if (peak <= 0.001) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = tone === 'pulse' ? 'square' : tone === 'chime' ? 'sine' : 'triangle';

  if (tone === 'siren') {
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.26);
  } else if (tone === 'pulse') {
    osc.frequency.setValueAtTime(780, now);
  } else {
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
  }

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.28);
}

export type MoveSoundKind = 'move' | 'capture' | 'check' | 'castle' | 'gameover';

export function playChessSound(
  kind: MoveSoundKind,
  tone: ToneType,
  volume: number,
  muted: boolean
) {
  if (muted) return;
  const basePeak = (Math.max(0, Math.min(100, volume)) / 100) * 0.2;
  if (basePeak <= 0.001) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const oscType: OscillatorType =
    tone === 'pulse' ? 'triangle' : tone === 'chime' ? 'sine' : 'triangle';

  const blip = (freqStart: number, freqEnd: number, dur: number, offset = 0, gainScale = 1) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = oscType;
    osc.frequency.setValueAtTime(freqStart, now + offset);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + offset + dur);
    }
    gain.gain.setValueAtTime(0.001, now + offset);
    gain.gain.exponentialRampToValueAtTime(basePeak * gainScale, now + offset + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + offset);
    osc.stop(now + offset + dur + 0.02);
  };

  if (kind === 'move') {
    blip(320, 190, 0.075, 0, 0.7);
  } else if (kind === 'capture') {
    blip(260, 120, 0.09, 0, 1.0);
    blip(480, 320, 0.06, 0.02, 0.45);
  } else if (kind === 'castle') {
    blip(300, 200, 0.065, 0, 0.65);
    blip(380, 240, 0.075, 0.07, 0.65);
  } else if (kind === 'check') {
    blip(580, 740, 0.12, 0, 0.85);
    blip(880, 880, 0.14, 0.08, 0.6);
  } else if (kind === 'gameover') {
    blip(523.25, 523.25, 0.15, 0, 0.7);
    blip(659.25, 659.25, 0.15, 0.1, 0.7);
    blip(783.99, 783.99, 0.28, 0.2, 0.85);
  }
}
