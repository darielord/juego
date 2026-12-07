export function fallCoin(coin: Coin, deltaMs: number): Coin {
  return { ...coin, y: coin.y + (coin.speed * deltaMs) / 1000 };
}

export type Coin = {
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly speed: number;
};

export function spawnCoin(
  canvasWidth: number,
  size: number,
  speed: number,
): Coin {
  const x = Math.floor((canvasWidth - size) * Math.random());

  return { x: x, y: -size, size: size, speed: speed };
}
