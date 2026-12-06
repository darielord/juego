export type Keyboard = {
  readonly pressed: Set<string>;
  readonly dispose: () => void;
};

export function createKeyboard(): Keyboard {
  const pressed = new Set<string>();

  const onDown = (e: KeyboardEvent) => {
    pressed.add(e.code);
  };

  window.addEventListener("keydown", onDown);

  const onUp = (e: KeyboardEvent) => {
    pressed.delete(e.code);
  };

  window.addEventListener("keyup", onUp);
  const dispose = () => {
    window.removeEventListener("keydown", onDown);
    window.removeEventListener("keyup", onUp);
  };

  return { pressed, dispose };
}
