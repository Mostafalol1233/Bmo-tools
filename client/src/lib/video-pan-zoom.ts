export type PanZoomState = { zoomPct: number; xPct: number; yPct: number };
export type PanZoomCrop = { x: number; y: number; width: number; height: number };

export function validatePanZoomState(state: PanZoomState): PanZoomState {
  if (!Number.isFinite(state.zoomPct) || state.zoomPct < 100 || state.zoomPct > 400) throw new Error('Zoom must be from 100% to 400%.');
  if (!Number.isFinite(state.xPct) || state.xPct < 0 || state.xPct > 100 || !Number.isFinite(state.yPct) || state.yPct < 0 || state.yPct > 100) throw new Error('Pan position must be from 0% to 100%.');
  return state;
}

/** xPct/yPct move the crop across its available travel: 0 is left/top, 100 is right/bottom. */
export function calculatePanZoomCrop(sourceWidth: number, sourceHeight: number, state: PanZoomState): PanZoomCrop {
  if (![sourceWidth, sourceHeight].every((value) => Number.isFinite(value) && value > 0)) throw new Error('Source video dimensions must be positive.');
  validatePanZoomState(state);
  const zoom = state.zoomPct / 100;
  const width = sourceWidth / zoom; const height = sourceHeight / zoom;
  return { x: (sourceWidth - width) * state.xPct / 100, y: (sourceHeight - height) * state.yPct / 100, width, height };
}

export function interpolatePanZoom(start: PanZoomState, end: PanZoomState, progress: number): PanZoomState {
  validatePanZoomState(start); validatePanZoomState(end);
  if (!Number.isFinite(progress)) throw new Error('Pan-and-zoom progress must be finite.');
  const t = Math.max(0, Math.min(1, progress));
  const lerp = (from: number, to: number) => from + (to - from) * t;
  return { zoomPct: lerp(start.zoomPct, end.zoomPct), xPct: lerp(start.xPct, end.xPct), yPct: lerp(start.yPct, end.yPct) };
}
