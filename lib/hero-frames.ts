export const FRAME_COUNT = 270;

export function framePath(index: number) {
  const clampedIndex = Math.min(Math.max(index, 0), FRAME_COUNT - 1);
  return `/hero_Images/ezgif-frame-${String(clampedIndex + 1).padStart(3, "0")}.jpg`;
}
