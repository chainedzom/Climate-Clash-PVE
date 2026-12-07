# Non-code rights review

## Educational-text authorization update (2026-12-06)

The maintainer explicitly authorized CC BY 4.0 for original game educational text in English and Simplified Chinese. [LICENSE_SCOPE.md](../LICENSE_SCOPE.md) lists exact fields and document reproductions; [LICENSE-CONTENT.md](../LICENSE-CONTENT.md) provides the notice, official terms and collective attribution. Original implementation remains MIT. This supersedes earlier blanket statements that all educational text lacks a selected license. Historical records and pending provenance evidence remain intact; authorization is not independent proof of individual authorship or third-party permission. Images, third-party excerpts, survey wording and other course/design/document prose remain outside this grant.

The maintainer has confirmed responsibility for software implementation, and reports that other team members contributed ideas, suggestions, design discussions and improvement directions without directly writing code. That statement does not establish ownership or publication permission for every non-code work. Those rights are reviewed separately from the MIT source-code license and public attribution.

## Reviewed material categories

| Material | Located in | Current conclusion / required evidence |
| --- | --- | --- |
| Card names, educational/narrative wording and translations | src/game/cards/*.ts, CardDesigns.md | Authorship and contribution sources not established; confirm rights and any adapted sources for each affected card/text field. Code authorship does not automatically establish narrative authorship. |
| Enemy/level descriptions and translations | src/game/enemies/*.ts, src/game/levels/*.ts | Same review required; separate numeric mechanics/implementation from prose. |
| Interface educational explanations, survey text and links | src/app/i18n.ts, src/app/App.tsx, index.html | Identify original vs adapted text, confirm educational claims/references and permission to publish external survey endpoints. Do not commit survey responses. |
| Images, illustrations, QR, fallback artwork | public/ | 51 tracked images inventoried with SHA-256 and selected metadata markers; creator, source and reuse/publication permission unknown. QR destination and visible contents need human review. |
| Design/course/project documents | CardDesigns.md, EnemyActions.md, Setup.md, Ideas.md, AGENTS.md, DataPath.md, Stages.md, README.md and other prose | Confirm whose expression/material is included and any course/team restrictions. New documentation does not retroactively clear earlier content. |
| AI-assisted material and logs | AI_ACKNOWLEDGEMENTS.md, Agent_Usage_Log.md, potentially individual assets | Preserve Generative AI Acknowledgements and available provenance; no assumption that all images are AI-generated or that an AI record alone proves rights. |
| Third-party references and dependencies | reference fields, package manifests/lockfile, upstream license/notice files | A citation/link is not reproduction permission. Software dependencies retain their own licenses; a future content license cannot override those terms. |

[Static asset inventory](AssetRightsInventory.md) lists every currently tracked public asset. [Text/design inventory](ContentRightsInventory.md) lists existing content-bearing paths reviewed for scope. These are inventories of review targets, not completed copyright clearances. No external material was fetched or reused to fill missing credits. A team member's participation in discussions alone is not being treated as code authorship or proof of ownership in a particular work.

## Permission record for each material

| Field | Record |
| --- | --- |
| Exact path and text field / asset hash | [Pending confirmation] |
| Original creator / rights holder | [Pending confirmation; do not publish a private identity] |
| Original source or private evidence reference | [Pending confirmation; publish only approved information] |
| Original, adapted, third-party or AI-assisted | [Pending confirmation] |
| Permission to publish this material in the public repository | [Pending confirmation] |
| Redistribution/modification license or limited permission | [Pending confirmation; no blanket MIT for non-code] |
| Approved public credit / license notice | [Pending confirmation; name, nickname or GitHub username allowed] |
| Approval date and public-consent status | [Pending confirmation] |

Keep private permission evidence outside Git. Public attribution consent and permission to publish/relicense a work are separate approvals. If a material cannot be cleared, obtain permission or remove/replace it with authorized material and review any copies already public; history copies require their own review and any cleanup requires explicit authorization. Do not remove or replace assets, change card designs or rewrite history merely to mark this checklist complete.

## Public repository follow-up

The repository is public. MIT covers original code within the [license scope](../LICENSE_SCOPE.md). Continue to document permissions for each unresolved non-code item and review any material already public.
