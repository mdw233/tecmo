export type Vec2 = {
  x: number;
  y: number;
};

export type GameState = {
  timeMs: number;
  player: {
    pos: Vec2;
    vel: Vec2;
  };
  input: {
    up: boolean;
    down: boolean;
    left: boolean;
    right: boolean;
    sprint: boolean;
  };
};
