import { loadImage } from "./loadImage";

export type SpriteDef = {
  readonly src: string;
  readonly frameWidth: number;
  readonly frameHeight: number;
  readonly frameCount: number;
};

export type LoadedSprite = {
  readonly image: HTMLImageElement;
  readonly frameWidth: number;
  readonly frameHeight: number;
  readonly frameCount: number;
};

export const RUNNER: SpriteDef = {
  src: "/runner.png",
  frameWidth: 130,
  frameHeight: 150,
  frameCount: 7,
};

export async function loadSprite(def: SpriteDef): Promise<LoadedSprite> {
  const image = await loadImage(def.src);
  return {
    image,
    frameWidth: def.frameWidth,
    frameHeight: def.frameHeight,
    frameCount: def.frameCount,
  };
}
