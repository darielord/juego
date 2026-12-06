export type Player =
  | { readonly kind: "idle" }
  | { readonly kind: "running"; readonly x: number };

export function describePlayer(p: Player): string {
  switch (p.kind) {
    case "idle":
      return "Estamos en idle";

    case "running": {
      return `RUNNING ${p.x}`;
    }

    default: {
      const _exhaustive: never = p;
      throw new Error(`${_exhaustive}`);
    }
  }
}
