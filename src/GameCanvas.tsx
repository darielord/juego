import { useEffect, useRef } from "react";
import { loadSprite } from "./sprite";
import { RUNNER } from "./sprite";
import { frameRect } from "./frameRect";
import { clamp } from "./clamp";

import { createKeyboard } from "./keys";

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

    const keyboard = createKeyboard();

    ctx.fillStyle = "gray";

    ctx.fillRect(0, 0, canvas.width, canvas.height);

    loadSprite(RUNNER)
      .then((sprite) => {
        let last = 0;

        let elapsed = 0;
        let index = 0;
        let x = 100;

        let facingLeft = false;
        const SPEED = 200;

        const draw = (now: number) => {
          console.log(keyboard.pressed.has("ArrowRight"));
          const delta = last === 0 ? 0 : now - last;
          if (keyboard.pressed.has("ArrowRight")) {
            facingLeft = false;

            x += (SPEED * delta) / 1000;
          } else if (keyboard.pressed.has("ArrowLeft")) {
            facingLeft = true;

            x -= (SPEED * delta) / 1000;
          }

          x = clamp(x, 0, canvas.width - sprite.frameWidth);

          elapsed += delta;

          if (elapsed >= 100) {
            elapsed = 0;
            index = (index + 1) % sprite.frameCount;
          }
          const rect = frameRect(
            index,
            sprite.frameWidth,
            sprite.frameHeight,
            sprite.frameCount,
          );

          last = now;
          ctx.fillStyle = "gray";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.save();

          const drawX = facingLeft ? 0 : x;

          if (facingLeft) {
            ctx.translate(x + sprite.frameWidth, 0);
            ctx.scale(-1, 1);
          }

          ctx.drawImage(
            sprite.image,
            rect.x,
            rect.y,
            rect.width,
            rect.height,
            drawX,
            100,
            sprite.frameWidth,
            sprite.frameHeight,
          );
          ctx.restore();
          frameId = requestAnimationFrame(draw);
        };
        frameId = requestAnimationFrame(draw);
      })
      .catch((e) => console.error(e));

    return () => {
      cancelAnimationFrame(frameId);
      keyboard.dispose();
    };
  }, []);

  return <canvas ref={ref} width={640} height={360}></canvas>;
}
