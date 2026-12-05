export type Rect = {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
};

export function frameRect(
  index: number,
  frameW: number,
  frameH: number,
  columns: number,
): Rect {
  const col = index % columns;

  const row = Math.floor(index / columns);

  return { x: col * frameW, y: row * frameH, width: frameW, height: frameH };
}
