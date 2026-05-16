"use client";

import { useEffect, useRef } from "react";
import { applyKeyboardInput } from "@/game/input";
import { createInitialState, render, tick } from "@/game/engine";

export default function TecmoGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let state = createInitialState();
    let raf = 0;
    let last = performance.now();
    const pressed = new Set<string>();

    const onDown = (e: KeyboardEvent) => {
      pressed.add(e.code);
      state = { ...state, input: applyKeyboardInput(state, pressed) };
    };

    const onUp = (e: KeyboardEvent) => {
      pressed.delete(e.code);
      state = { ...state, input: applyKeyboardInput(state, pressed) };
    };

    const frame = (now: number) => {
      const dt = Math.min(33, now - last);
      last = now;
      state = tick(state, dt);
      render(ctx, state);
      raf = requestAnimationFrame(frame);
    };

    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, []);

  return (
    <div className="space-y-3">
      <canvas
        ref={canvasRef}
        width={320}
        height={240}
        className="h-[480px] w-full max-w-[640px] rounded-lg border border-neutral-700 bg-black [image-rendering:pixelated]"
      />
      <p className="text-sm text-neutral-400">WASD/Arrows to move, Shift to sprint.</p>
    </div>
  );
}
