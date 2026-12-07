# License scope

The maintainer has confirmed responsibility for all software development and code implementation, and has authorized MIT licensing of original source code they have the right to license. The confirmed copyright credit is **Yuxuan Wang**. [LICENSE](LICENSE) contains the unmodified MIT terms. The repository is public.

## Original software — MIT

The MIT grant applies to original implementation code, tests and build/tooling configuration authored by the maintainer: executable logic and implementation comments in `src/**/*.ts`, `src/**/*.tsx`, `src/**/*.css`, `tests/**/*.ts`, `tests/**/*.tsx`, root JavaScript/TypeScript configuration, `index.html`, package manifests/lockfile, TypeScript configuration, `.gitignore` and `.github/` configuration. Third-party portions retain their own notices and terms. Functional numeric rule configuration is included; this does not claim exclusive ownership of ideas or game mechanics.

## Original game educational text — CC BY 4.0

Effective 2026-12-06, the maintainer explicitly authorizes [CC BY 4.0](LICENSE-CONTENT.md) for original English and Simplified Chinese game educational text, to the extent the project has rights to license it. The exact scope is:

| Location | Covered text only |
| --- | --- |
| src/game/cards/{level1,level2,level3,placeholders}.ts | Localized name, description and environmentalDescription values |
| src/game/enemies/{level1,level2,level3,placeholders}.ts | Localized name, description and environmentalDescription values |
| src/game/levels/catalog.ts | Localized title and description values |
| src/game/levels/{level01,level02,level03}.ts | Localized description values |
| src/app/i18n.ts | The concepts educational explanation text in both languages |
| src/game/cards/CardDesigns.md, src/game/enemies/EnemyActions.md, README.md, README.en.md | Reproductions or translations of the covered text above only |

Braces in paths enumerate existing files, not entire directories. This is a content license, not an alternative software license for the entire file. IDs, executable logic, data structures, functional numeric configuration and rendering/localization implementation remain MIT. Ordinary interface controls, errors, battle-log templates and survey wording are outside this educational-text grant. No designs, text bodies or numerical rules are changed by this licensing update.

Use the collective credit **Climate Clash project contributors**, source link, license link and modification notice described in [LICENSE-CONTENT.md](LICENSE-CONTENT.md). Collective credit does not allocate individual text authorship. Commercial reuse and adaptations are allowed under the official terms; adaptations need not use the same license. Existing MIT permissions for previously released code are unaffected.

## Other non-code content and third-party exceptions

Images, QR artwork, illustrations, fonts, audio, video, surveys, external research excerpts, third-party material and other course/design/document prose are outside both grants unless separately identified. This applies even when embedded in source files. All public/ assets remain outside these grants pending separate authorization. References and links do not license the works they point to; third-party notices and permissions remain applicable.

The educational-text authorization records the user's licensing decision, not independent verification of each passage's provenance or third-party permissions. Outstanding source-specific rights remain tracked in [NonCodeRightsReview.md](docs/NonCodeRightsReview.md) and its inventories. Pending items outside the grant receive no reuse permission from this repository; this is not an assertion of ownership. Do not label the entire repository or game as wholly MIT or wholly CC BY 4.0.

## Attribution and contributions

Software development and maintenance credit is separate from project ideation, suggestions, design discussions and improvement-direction credit. Acknowledgement is not code copyright ownership, a Git commit, co-authorship metadata or repository permission. Names, nicknames and GitHub usernames are all valid display choices; GitHub accounts and links are optional. The maintainer has confirmed public attribution consent for Joshua Chin, Devin Lee and Hanyin Liu; no individual role allocation is inferred. Any future unconfirmed identities remain placeholders. See [README.md](README.md) and [Contributors.md](docs/Contributors.md).

See the [AI Use Policy](docs/ai-policy.md). Generative AI assistance remains disclosed in [AI_ACKNOWLEDGEMENTS.md](AI_ACKNOWLEDGEMENTS.md); that disclosure does not settle rights in any generated material.
