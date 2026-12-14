import { useEffect, useRef } from "react";
import { loadSprite } from "./sprite";
import { RUNNER } from "./sprite";
import { frameRect } from "./frameRect";
import { clamp } from "./clamp";

import { spawnCoin } from "./coin";

import { fallCoin } from "./coin";

import type { Coin } from "./coin";

import { createKeyboard } from "./keys";

import { overlaps } from "./collision";

import { type Rect } from "./frameRect";

type GameState = "playing" | "gameOver";

const GAME_TIME = 30000;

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
        let coins: Coin[] = [];
        let score = 0;
        let state: GameState = "playing";
        let timeLeft = GAME_TIME;

        let spawnTimer = 0;

        let facingLeft = false;
        const SPEED = 200;

        const draw = (now: number) => {
          const delta = last === 0 ? 0 : now - last;

          if (state === "playing") {
            timeLeft -= delta;
          }

          if (timeLeft <= 0) {
            timeLeft = 0;
            state = "gameOver";
          }
          if (state === "gameOver" && keyboard.pressed.has("Enter")) {
            timeLeft = GAME_TIME;
            state = "playing";
            score = 0;
            coins = [];
            spawnTimer = 0;
            x = 100;
          }

          if (state === "playing") {
            spawnTimer += delta;

            if (spawnTimer >= 1000) {
              spawnTimer = 0;
              coins = [...coins, spawnCoin(canvas.width, 30, 120)];
            }
            coins = coins.map((c) => fallCoin(c, delta));
            const playerRect: Rect = {
              x,
              y: 100,
              width: sprite.frameWidth,
              height: sprite.frameHeight,
            };
            const caught = coins.filter((c) =>
              overlaps(playerRect, {
                x: c.x,
                y: c.y,
                width: c.size,
                height: c.size,
              }),
            );
            score += caught.length;

            coins = coins.filter(
              (c) =>
                !overlaps(playerRect, {
                  x: c.x,
                  y: c.y,
                  width: c.size,
                  height: c.size,
                }) && c.y < canvas.height,
            );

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
          ctx.fillStyle = "gold";

          coins.forEach((c) => ctx.fillRect(c.x, c.y, c.size, c.size));

          ctx.fillStyle = "white";

          ctx.font = "24px sans-serif";

          ctx.fillText(`Score: ${score}`, 10, 30);

          ctx.fillText(`Time: ${Math.ceil(timeLeft / 1000)}`, 10, 60);

          if (state === "gameOver") {
            ctx.textAlign = "center";
            ctx.fillText("Game over", canvas.width / 2, canvas.height / 2);
            ctx.fillText(
              "Press Enter to restart",
              canvas.width / 2,
              canvas.height / 2 + 40,
            );

            ctx.textAlign = "left";
          }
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
