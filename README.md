# Team Bumblefuckery

Original games, creative prototypes, and experiments. Audacious ambition, playable results, and a healthy appreciation for ridiculous ideas.

**Public workspace.** Only intentionally public original work belongs here. Keep private household apps and data, personal images, account information, credentials, private research, third-party game files, and internal Git histories out of this repository. Review anything before publishing. Public visibility is not a grant of an open-source license; a project-specific license can be selected separately.

## First project: Honest Little Games

Small, satisfying, low-friction games designed for a few minutes of decompression or a longer idle session. The game shown in the preview should be the game people actually play.

- [Fish Camp prototype](games/fish-camp/Big%20Brain%20-%20Fish%20Camp.html)
- [Fishery prototype](games/fish-camp/Fishery.html)
- [Walk into Bumbletown using the HTML launcher](index.html)
- [Fishery: Frontier Works](games/fish-camp/Frontier%20Works.html) — four regional contracts
- [Goldworks: Riverbed Rush](games/goldworks/Goldworks.html) — four mining contracts
- [Lane Lab](games/lane-lab/Lane%20Lab.html) — four three-lane arcade stages
- [Game design and builder handoff](games/DESIGN.md)

Bumbletown is a walkable original game hub: tap or drag to steer your avatar into each district and play its game, then return home. [Direct game catalog](catalog.html) is an accessible shortcut. The HTML prototypes are standalone, experimental starting points; download/clone and open locally in a browser, or serve the folder locally. They're not finished commercial products. All three new prototypes have runnable Node VM regression harnesses; real-device visual/touch testing remains outstanding. The design document distinguishes implemented features from the ambitious roadmap.

## Principles

- Build the fun first, then extend it.
- Prefer simple inputs and satisfying feedback over complex controls.
- Depth comes from connected systems, not overwhelming players.
- Make original art, levels, names, and sound; do not lift existing game assets.
- No bait-and-switch advertising. Record the actual game.
- No microtransactions, imposed scarcity outside the level's own mechanics, manipulative monetization, forced interruptions, or punishment for taking a break.

Pull requests and changes should identify the actual playable behavior, how it was tested, and what remains unfinished.

## Offline phone build
The [mobile packaging project and Codex handoff](mobile/README.md) bundles all three games and Bumbletown inside an offline native app container. Asset staging has passed; the actual signed mobile binaries and hardware tests are the next checkpoint.
