/**
 * Shared constants + a tiny pub/sub for the hero frame sequence.
 *
 * The preloader needs to know how much of the 270-frame sequence is buffered,
 * but it must not subscribe through React state on the hero (that would
 * re-render the canvas host on every image load). A module-level store keeps
 * the two in sync with one event per animation frame.
 */

export const FRAME_COUNT = 270;

export const FRAME_PROGRESS_EVENT = "hm:hero-frames";

export interface HeroFrameProgress {
  loaded: number;
  total: number;
  firstFrameReady: boolean;
}

let progress: HeroFrameProgress = {
  loaded: 0,
  total: FRAME_COUNT,
  firstFrameReady: false,
};

export function getFrameProgress(): HeroFrameProgress {
  return progress;
}

export function publishFrameProgress(next: HeroFrameProgress) {
  progress = next;

  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<HeroFrameProgress>(FRAME_PROGRESS_EVENT, { detail: next }));
}

export function framePath(index: number) {
  const clampedIndex = Math.min(Math.max(index, 0), FRAME_COUNT - 1);
  return `/hero_Images/ezgif-frame-${String(clampedIndex + 1).padStart(3, "0")}.jpg`;
}
