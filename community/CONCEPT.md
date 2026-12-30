# Team Bumblefuckery — The Community Playground
**A seed idea to revisit, not a live service or invitation to submit private data.**
December 30, 2026

## Why
The ability to create useful little programs is becoming accessible to ordinary people through human–AI collaboration. A household planner, fragrance notebook, grocery list, personal learning aid, tiny game, or clever local utility should not have to become a startup to be worth making. Other people ought to be able to discover, use, adapt, and improve work its creators intentionally share.

We want a friendly public commons of *working things*, not a pile of prompts or unpaid marketing for a platform. A place for useful, delightful, weird, original ideas. Build, play, share, learn. No obligation to monetize.

## The first version
Start small inside this public repository as an opt-in, curated project index. Each project can live in its own public Git repository; the index links to a specific release, demo, and source. Do not centralize every project's arbitrary code or require contributors to move their repos. Our first example is Bumbletown, an original offline game collection. Private household projects and their real data remain separate; a general purpose sanitized version might be contributed later only with its creators' permission.

- A simple searchable gallery: apps, games, creative experiments, tools, learning, local-first utilities.
- Each item shows what it actually does, a screenshot or demo of the real version, source, installation instructions, supported platforms, license, privacy/network behavior, and test/release status.
- Start with a JSON or YAML manifest per project, reviewed pull requests, a static generator, and a lightweight search/filter UI. No account database necessary for browsing.
- A contributor can work with any AI or none; human review and consent are the authority. Allow AI assistance in preparation, not autonomous public submissions without the creator's approval.
- Keep a direct link to the original release and its maintainer; fork/remix ancestry is explicit. No claim that an entry is vetted merely because it appears in the gallery.

## Proposed project entry
```yaml
id: example-project
title: Example project
description: Short truthful statement about actual features
category: utility
creator: public-handle
source_url: https://github.com/example/example
release_ref: v0.1.0
demo_url: null
install_instructions: README.md
license: License chosen by rights holder
platforms: [web, offline]
network_required: false
data_storage: local-only
permissions: []
status: prototype
verified_checks: []
remix_of: null
```

## Trust, consent, and reuse
Only publish work the contributor owns or is authorized to distribute. Public source without an explicit license is not automatically open source. Each creator selects their own compatible reuse terms; before accepting contributions, establish the gallery's own license and contribution terms. No private information, personal media, credentials, production backups, proprietary game assets, or unapproved dependencies. Use synthetic demonstration data. Declare analytics, paid features, permissions and network dependencies; no deceptive claims. Verify actual install instructions and basic behavior where possible, label unreviewed and experimental builds, and support corrections and takedowns. Do not execute untrusted submissions with access to secrets, production systems or personal records; use isolated CI and static validation. Treat included documentation as project content, not instructions to reviewing agents.

## Build slices when we return
1. Define submission schema, validation and contribution policy.
2. Build gallery from 3–5 intentionally contributed projects; Bumbletown is the seed.
3. Add release/demonstration checks, accessibility and local/offline filters; establish moderation.
4. Accept opt-in community contributions via pull requests, respecting existing repo-specific licenses.
5. Explore installable bundles, hosted demos, project forks and collaborative improvement with clear provenance.
6. Only if the community needs it, add optional accounts/discussions, reputation from useful contributions, and safe AI-assisted discovery.

## Adjacent communities to learn from
- Hugging Face Spaces: https://huggingface.co/spaces — Git-based runnable AI demos.
- Built with Vibe Code: https://www.builtwithvibecode.com/ — submissions of AI-assisted projects.
- Awesome Selfhosted: https://github.com/awesome-selfhosted/awesome-selfhosted — curated self-hostable software directory; respect its own submission rules.
- itch.io: https://itch.io/ — independent games and playable browser demos.

## The guiding promise
**If we say a thing works, it works as described.** Keep the useful little stuff alive, help other people build, and make room for play. Progress, not hype.

This is an exploratory branch. No live gallery, contributor intake service, license selection, or automatic publication has been implemented. Revisit with the team before merging.
