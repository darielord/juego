import { useEffect, useRef } from "react";
import { loadSprite } from "./sprite";
import { RUNNER } from "./sprite";
import { frameRect } from "./frameRect";

export function GameCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;

    if (canvas === null) {
      return;
    }

    const ctx = canvas.getContext("2d");

    if (ctx === null) {
      return;
    }
    ctx.fillStyle = "gray";

    ctx.fillRect(0, 0, canvas.width, canvas.height);

    loadSprite(RUNNER)
      .then((sprite) => {
        const rect = frameRect(
          3,
          sprite.frameWidth,
          sprite.frameHeight,
          sprite.frameCount,
        );

        ctx.drawImage(
          sprite.image,
          rect.x,
          rect.y,
          rect.width,
          rect.height,
          100,
          100,
          sprite.frameWidth,
          sprite.frameHeight,
        );
      })
      .catch((e) => console.error(e));
  }, []);

  return <canvas ref={ref} width={640} height={360}></canvas>;
}
