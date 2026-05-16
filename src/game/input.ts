import { GameState } from "./types";

export function applyKeyboardInput(state: GameState, pressed: Set<string>): GameState["input"] {
  return {
    up: pressed.has("ArrowUp") || pressed.has("KeyW"),
    down: pressed.has("ArrowDown") || pressed.has("KeyS"),
    left: pressed.has("ArrowLeft") || pressed.has("KeyA"),
    right: pressed.has("ArrowRight") || pressed.has("KeyD"),
    sprint: pressed.has("ShiftLeft") || pressed.has("ShiftRight"),
  };
}
