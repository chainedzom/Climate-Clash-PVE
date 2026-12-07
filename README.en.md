# Climate Clash

[中文项目文档](README.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Security](SECURITY.md)

An environmental education single-player PvE card-game prototype for UCSD students and nearby communities. Explore immediate and ongoing environmental effects through turn-based card play. English is the default; Simplified Chinese is optional, and changing language preserves the battle.

[Play the deployed prototype](https://climate-clash-pve.vercel.app) · [Repository](https://github.com/chainedzom/Climate-Clash-PVE) · [Issues](https://github.com/chainedzom/Climate-Clash-PVE/issues) · [Pull requests](https://github.com/chainedzom/Climate-Clash-PVE/pulls) · [Releases](https://github.com/chainedzom/Climate-Clash-PVE/releases)

The GitHub repository is public and the open-source setup is merged into the default branch, `main`. Original implementation code the maintainer has the right to license is covered by [MIT](LICENSE), within [LICENSE_SCOPE.md](LICENSE_SCOPE.md). Original English and Simplified Chinese game educational text is licensed under [CC BY 4.0](LICENSE-CONTENT.md); exact fields and document reproductions are listed in [LICENSE_SCOPE.md](LICENSE_SCOPE.md). Code remains MIT. Credit the Climate Clash project contributors, link the source and license, and indicate changes. Images, third-party excerpts and other course/design/document content are outside this grant pending separate authorization. No release has been published. See [the setup report](docs/OpenSourceSetupReport.md).

## Features and limitations

- Three playable prototype levels, with a fourth introduction and optional survey links.
- Action/event cards, energy, draw/discard/reshuffle mechanics, enemy intents, ongoing effects and battle logs.
- A rule engine separate from React, with unit and UI tests.
- No accounts, backend, database or multiplayer. Balance values, educational content, accessibility and presentation remain works in progress. Survey participation is optional and uses an external Google form.

Start Game → optional survey introduction → Level Selection → level introduction → Start Game. Select a card to inspect it, then Use; End Turn resolves the enemy and ongoing effects. Refreshing or leaving does not save battle progress.

## Development

Use Node.js 22.12+ within the 22 series, Node 24, or Node 26+ and npm (22 LTS recommended). Vitest and coverage-v8 are pinned together at 5.1.2. CI uses Node 22; local verification used Node 24.18.0. Vercel currently reports Node 26.x; its configuration is preserved.

```sh
npm ci
npm run dev
```

No application environment variables are required. Do not copy deployment credentials into client code. Existing `.env.local` and `.vercel/` files are local-only and ignored. An `.env.example` is unnecessary at present.

```sh
npm test
npm run test:coverage
npm run lint
npm run build
npm run preview
```

`build` checks TypeScript and writes `dist/`. Coverage writes `coverage/index.html`. Vercel hosts the existing static Vite deployment; use `npm run build` and output directory `dist`. Deployment remains under maintainer control; these setup changes do not deploy or modify Vercel configuration.

## Structure

`src/game/{types,cards,levels,enemies,effects,core}` separates types, content and rules. `src/app` contains React UI, localization and artwork mapping. `tests` contains Vitest/Testing Library tests; `public` contains static assets. [CardDesigns.md](src/game/cards/CardDesigns.md) records bilingual card designs. [Stages.md](Stages.md) contains development history and limitations; [AGENTS.md](AGENTS.md) defines contribution constraints. These existing documents remain in Chinese.

## Contributing and attribution

Use the [contribution guide](CONTRIBUTING.md) and [issue forms](SUPPORT.md). See [AI acknowledgements](AI_ACKNOWLEDGEMENTS.md) and [third-party review](THIRD_PARTY_NOTICES.md). Authorship and asset ownership are not inferred from Git identities. No support SLA, release date or final roadmap is promised. The package version is `0.1.0`; a first prerelease may use `v0.1.0-alpha.1` after approval. No tag or release was created.


## Software Development and Maintenance

**Yuxuan Wang** — all software development, code implementation and maintenance, as confirmed by the maintainer. Only the confirmed code copyright holder is named in LICENSE. Generative AI assistance is separately disclosed below.

## Project Contributors

**Joshua Chin, Devin Lee, Hanyin Liu** — project ideation, inspirational suggestions, design discussions and improvement directions; no direct code writing, as reported by the maintainer. The maintainer confirms consent to these public display names. No individual allocation of roles is inferred, and no GitHub account/link is required. See [the contribution record](docs/Contributors.md). Attribution consent does not authorize publishing or relicensing non-code materials, confer code copyright or repository access, or create Git co-authorship.

## Generative AI Acknowledgements

See the [AI Use Policy](docs/ai-policy.md). The course-related [Generative AI Acknowledgements](AI_ACKNOWLEDGEMENTS.md) and [agent usage log](Agent_Usage_Log.md) are retained. Unavailable metrics are not estimated. Non-code rights remain tracked independently in [the rights review](docs/NonCodeRightsReview.md).
