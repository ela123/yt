/**
 * Deterministic audio-reactive envelope helpers.
 * When real audio data is supplied, this can be backed by @remotion/media-utils;
 * by default it provides a smooth, deterministic documentary pulse.
 */
export const getDocumentaryPulse = (frame: number, fps: number, bpm = 64): number => {
  const beatsPerSecond = bpm / 60;
  const phase = (frame / fps) * beatsPerSecond * Math.PI * 2;
  const raw = (Math.sin(phase) + 1) * 0.5;
  const harmonic = (Math.sin(phase * 0.5 + 0.8) + 1) * 0.5;
  return 0.25 + raw * 0.45 + harmonic * 0.3;
};
