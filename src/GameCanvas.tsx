import { useEffect, useRef } from "react";
import { loadSprite } from "./sprite";
import { RUNNER } from "./sprite";
import { frameRect } from "./frameRect";

export function GameCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let frameId = 0;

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
        let last = 0;

        const rect = frameRect(
          3,
          sprite.frameWidth,
          sprite.frameHeight,
          sprite.frameCount,
        );

        const draw = (now: number) => {
          const delta = last === 0 ? 0 : now - last;
          console.log(delta);
          last = now;
          ctx.fillStyle = "gray";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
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
          frameId = requestAnimationFrame(draw);
        };
        frameId = requestAnimationFrame(draw);
      })
      .catch((e) => console.error(e));

    return () => cancelAnimationFrame(frameId);
  }, []);

  return <canvas ref={ref} width={640} height={360}></canvas>;
}
