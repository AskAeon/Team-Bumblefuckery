# Honest Little Games — design & builder handoff

## Mission
Make the little game that a 30-second gameplay preview promises, as a real game. The player can immediately tell what to do and can enjoy a short session or build a satisfying chain over time. All preview footage should come from a real build. Original designs and assets only. No deceptive marketing, punishment for stopping, or forced interruption.

## Product family
- **Fishery: Frontier Works** — tap or drag to walk; gather fish, carry visible stacks, convert them into meals, serve, collect payment, buy conveyor/worker/delivery automation. Regional contracts, fresh starts, changing scenery and increasingly ambitious goals. Optional personal bests, no forced timers.
- **Goldworks** — inherit the gather/carry/transform/deliver/upgrade engine. Start with ore, unlock a crusher, wash plant, smelter, carts and crew. Distinct original maps, ore grades and production bottlenecks. No real-world mining instructions needed; these are stylized fictional resources.
- **Lane Lab** — colorful abstract arcade runner: steer between three lanes, pass through arithmetic/upgrade gates, accumulate units, clear moving toy obstacles/targets. Keep input to swipes or taps, readable telegraphing, fast retries and playful visual effects. Entirely fictional arcade mechanics and original assets.
- **Other future loops** — wood mill, farm, bakery, snow camp, market/trade route; each may be its own focused game or eventually connect into a village economy if testing shows that improves the experience.

## Engineering progression
1. Preserve the original Fish Camp and Fishery HTML source as historical prototypes. Build the next version separately; test manually and with deterministic simulation.
2. Implement Fishery vertical slice: clear tutorial, responsive isometric map, gathering/processing/selling/collection loop, upgrade pads with prices and dependencies, progress contracts, level transitions, local autosave/resume, explicit reset, no third-party dependencies.
3. Improve the tactile feel: animated stacks, conveyor transit, character motion, readable labels, celebratory transitions, responsive HUD, theme variety, brightness/accessibility. Add further layout variation, original sprites and optional original sound in later iterations.
4. Extract an engine after the second working genre instance identifies true reuse: input, movement, station/action recipes, item inventories, deterministic economy, entity queues, upgrade prerequisites, level data, visual scene, save migration, accessibility, test harness. Keep asset themes and rules as content data. Do not prematurely generalize until Fishery and Goldworks both work.
5. Build Goldworks as a separate vertical slice, using the same engine seams, test distinct pacing and original production chains.
6. Build Lane Lab as its own compact simulation (time step, lanes, arithmetic gates, obstacle patterns, level goals, safe restarts). Share only modules that naturally transfer, not factory-specific simulation.
7. Create a lightweight launcher with game thumbnails, play/resume, opt-in settings and local saves. Android/iOS packaging later; offline by default. Consider browser distribution first for simple testing.
8. Design expansion using actual playtests: first meaningful action within 3 seconds, first upgrade shortly after starting, clear short-term next goal, no requirement to watch ads or grind. Record footage from real builds. Use playtest evidence to tune, rather than inventing metrics.

## Acceptance gates
- A new player can gather, process, serve, collect, and unlock automation without a walkthrough.
- Every material is accounted for: in stock, carried, in transit, transformed, or delivered. Coins only from actual deliveries. No negative stock or duplicate rewards.
- Progress persists across reloads and does not rely on a network. Reset requires confirmation.
- At least three distinct regional contracts complete through the intended gameplay; next-level state and completed-contract history persist. Finishing the campaign leaves the final factory playable.
- Touch, taps and keyboard controls work, labels remain legible on narrow screens, and pause/resume is safe.
- Public repo contains original game work only; no private project archives, account info, personal media, secrets, or existing commercial game assets.

## Status
The two dated initial HTML experiments are archived in `fish-camp/`. This document describes a development roadmap, not a claim that every planned game or feature is finished. Build each small slice, run the tests, and revise with human playtesting before calling it complete.
