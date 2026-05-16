import { GameState } from "./types";

const BASE_SPEED = 140;
const SPRINT_MULTIPLIER = 1.35;
const FRICTION = 0.85;

export function createInitialState(): GameState {
  return {
    timeMs: 0,
    player: {
      pos: { x: 160, y: 120 },
      vel: { x: 0, y: 0 },
    },
    input: {
      up: false,
      down: false,
      left: false,
      right: false,
      sprint: false,
    },
  };
}

export function tick(state: GameState, dtMs: number): GameState {
  const dt = dtMs / 1000;
  const speed = BASE_SPEED * (state.input.sprint ? SPRINT_MULTIPLIER : 1);

  const dirX = Number(state.input.right) - Number(state.input.left);
  const dirY = Number(state.input.down) - Number(state.input.up);

  const velX = dirX !== 0 ? dirX * speed : state.player.vel.x * FRICTION;
  const velY = dirY !== 0 ? dirY * speed : state.player.vel.y * FRICTION;

  const nextX = clamp(state.player.pos.x + velX * dt, 12, 308);
  const nextY = clamp(state.player.pos.y + velY * dt, 12, 228);

  return {
    ...state,
    timeMs: state.timeMs + dtMs,
    player: {
      pos: { x: nextX, y: nextY },
      vel: { x: velX, y: velY },
    },
  };
}

export function render(ctx: CanvasRenderingContext2D, state: GameState): void {
  ctx.clearRect(0, 0, 320, 240);

  // field
  ctx.fillStyle = "#0a6b2f";
  ctx.fillRect(0, 0, 320, 240);

  // yard lines
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  for (let x = 20; x < 320; x += 30) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 240);
    ctx.stroke();
  }

  // player
  ctx.fillStyle = "#ffd400";
  ctx.fillRect(state.player.pos.x - 4, state.player.pos.y - 4, 8, 8);
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}
