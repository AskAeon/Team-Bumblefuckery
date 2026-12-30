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

## First development checkpoint — 2026-12-30
- Fishery: Frontier Works is implemented as a separate HTML file, with four contracts, regional color palettes, three automation purchases, two personal upgrade tracks, station shortcuts, canvas animation, local save and continued final-region play.
- Goldworks: Riverbed Rush is a companion prototype with four mining contracts and independent save, ore/ingot art and tuned economy. It inherits the same map and station arrangement; future work should move shared mechanics into modules and build genuinely distinct map layouts, recipes and equipment.
- Lane Lab is a separate three-lane robot/upgrade-gate arcade prototype with four curated stages, automatic visual spark effects against toy blocks, arithmetic outcomes, local progression, pause/retry, and no real-world weapon representation.
- Node VM regression harnesses execute the actual scripts and simulation, including simulated input handlers and canvas draw calls. All twelve contracts/stages passed; the actual device touch layout, frame rate, accessibility and visual output still require human browser playtesting. A real Chromium launch was unavailable in the build workspace.
- A root HTML launcher provides access to the three games; open locally from a clone or serve the repository root. No hosting or app-store publication is implied by the source archive.

## The ambitious version: the advertisement is the first 30 seconds, not the whole game
Start with a little dock: see the fish, touch the screen, walk over, pick up the fish. Stack grows taller, carry it to the cutter, serve customers, and watch actual earned coins pile up. In the next minute, the first conveyor carries precisely the fish the player was just transporting. Each upgrade makes a visible physical change to the world; there is no magic idle number disconnected from what is happening. The player first performs a useful action by hand, then buys the ability to automate it, then puts the freed effort into a new interesting action. This is the fundamental progression unit.

### The living frontier
- **Dock → cannery → harbor:** start as a one-person fish camp; unlock cold storage, recipe stations, boats, different fishing grounds, sushi/food stalls, markets, and harbor shipping. Real material flow, finite buffer capacities, bottlenecks and visible cargo; no manufactured wait walls.
- **Creek → mine → foundry:** ore grades, carts, wash/refine/smelt recipes, bridges, warehouse, builders. A new machine changes what can be produced, not just the previous number by 10%. Coal/wood/power and tools become optional interdependent systems if that is fun.
- **Village → region:** connect independently good mini-worlds later. Fish lunches support crews, ore and tools enable upgrades, timber becomes construction material, deliveries carry actual stock. New areas evolve spatially, with original terrain and art; split routes, alternate recipes and deliberately constrained level challenges. Offer standalone or connected play; nobody must enjoy all genres.
- **Arcade routes:** optional short three-lane math/upgrade runs can be their own arcade collection, or future themed deliveries/expeditions that offer bonuses and new paths, never a forced progression gate. Friendly robot/toy antagonists and original visual designs.
- **Little lives:** villagers visibly arrive, work, eat and move; boats depart; machines have actual inputs and outputs. A lightweight simulation makes the place feel inhabited, without needing an LLM for every NPC.
- **Delight without coercion:** physical feedback, stacked cargo, animated logistics, seasonal environments, optional music using original or properly licensed assets, satisfying unlocks, little discoveries and cosmetic choices earned by play. No microtransactions, paid currencies, energy meters, waiting-to-play mechanics, streak guilt, artificial scarcity outside the natural rules of a level, or fake discounts. No hidden paid shortcut. Save and resume whenever desired.

### The engineering opportunity
Build each game as a clean vertical slice, then extract the genuinely recurrent system. Represent recipes as data (station, input, output, duration, capacity, unlock), upgrades as explicit dependencies, contracts as data (world layout, resources, objective, recipe/upgrade availability), logistics as item transfers with conservation checks, and scenery as an original theme. A second family of lane games uses discrete arithmetic/obstacle rules and its own movement/rendering. Create levels by composing working primitives, not copy-pasting fragile code. Test each level's solvability, economy, save state, fairness, visual legibility, and actual input. A designer should be able to create a new settlement or level without modifying the core engine. A future level editor could make this a creative playground for players as well as us.

### Honesty as a product rule
**If the preview shows it, the player can do it.** All advertising footage must be recorded from the actual released build, with no staged interactions or fake UI. Free playable demo or direct play link, plain pricing if a paid purchase is ever chosen, no bait-and-switch. Do not spam reviews/comments or impersonate customers; invite people to test the actual game where community rules allow. Treat honesty as a competitive advantage and verify every claim against a public release. 

## Bumbletown — walkable world hub
The root HTML launcher is now an original, walkable frontier town rather than a menu alone. Tap or drag/steer the little avatar into the Fishery, Goldworks, or Lane Lab district; crossing into its square automatically loads the game. Each game has a return-to-town control, and each keeps its own local progress. The town returns to a safe plaza spawn to avoid immediate re-entry. Keyboard and direct links provide alternative inputs. Lane Lab uses lane taps/swipes or left/right keys and automatic visual action, not a separate fire button. These hub routes passed scripted input/entry tests, not real phone playtests. Future hubs can grow physically, with new buildings and optional connected production, once the three individual games are polished. The direct card launcher remains at catalog.html.
