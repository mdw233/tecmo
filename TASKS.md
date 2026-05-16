# Tecmo Bowl-style Game — Task Breakdown

## Current status
- ✅ Local Next.js + TypeScript project created at `~/code/tecmo`
- ✅ Task list created and committed locally
- ✅ Initial playable shell started (canvas + movement + basic field render)
- ⏳ GitHub repo/issues pending when remote creation is unblocked

## 1) Project bootstrap and standards
- Configure repo metadata, branch strategy, labels, and issue templates.
- Add README with goals, stack, and run instructions.
- Add basic CI (typecheck/lint/build).

## 2) Core game architecture in Next.js
- Define game loop model (ticks, update/render separation).
- Build canvas/game surface inside Next.js app route.
- Add input system for keyboard + controller mapping.

## 3) Field, camera, and sprite pipeline
- Build retro field rendering and yard markers.
- Implement sprite animation state machine.
- Add camera tracking and screen shake for big hits.

## 4) Player movement + collision
- Implement acceleration, cut, and momentum.
- Add blocker/defender interactions.
- Add tackle resolution and fumble chance hooks.

## 5) Play-calling system
- Build pre-snap play select UI for offense/defense.
- Implement route/run path definitions.
- Wire AI behavior to selected play logic.

## 6) Ball mechanics (run/pass/kick)
- Implement handoff, passing arc, catch windows.
- Add interceptions, swats, and incomplete logic.
- Add punts/kickoffs/field goals (arcade-friendly rules).

## 7) Game rules + state management
- Quarters, clock, downs, distance, scoring.
- Possession changes, touchbacks, out-of-bounds.
- Pause/restart and end-of-game flow.

## 8) CPU AI and difficulty
- Defensive pursuit and coverage logic.
- Offensive play selection heuristics.
- Difficulty sliders (reaction, speed, aggression).

## 9) UI/UX and retro polish
- Scoreboard HUD, playbook overlays, transitions.
- Sound effects/music hooks.
- CRT/8-bit visual effects toggle.

## 10) Persistence + roadmap features
- Roster data model.
- Season/franchise scaffolding.
- Save/load progress.

## 11) Testing and balancing
- Deterministic simulation tests for core mechanics.
- Playtest scripts for tuning speed/tackle/pass balance.
- Performance pass for smooth 60fps target.

## 12) Release readiness
- Deploy on Vercel.
- Add changelog and contribution docs.
- Define post-MVP milestones.
