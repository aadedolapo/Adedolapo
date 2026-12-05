/**
 * Shared framing between the WebGL camera and the static SVG plate, so the live
 * render fades in over the fallback without a jump.
 * The frame is the world-space rectangle (at z = 0) that must always be visible.
 */
export const FRAME_W = 4.6;
export const FRAME_H = 3.95;
export const CAMERA_FOV = 35; // vertical, degrees
export const CAMERA_Z = FRAME_H / 2 / Math.tan(((CAMERA_FOV / 2) * Math.PI) / 180);

/** Camera distance that keeps the whole frame visible at a given aspect (matches SVG "meet"). */
export function cameraZFor(aspect: number) {
  const visibleH = Math.max(FRAME_H, FRAME_W / aspect);
  return visibleH / 2 / Math.tan(((CAMERA_FOV / 2) * Math.PI) / 180);
}
