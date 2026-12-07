# AI Use Policy

This policy describes how Climate Clash uses generative AI. The maintainer updates it as project practices change.

Last updated: December 6, 2026.

## Policy

**AI can assist development. The maintainer is responsible for what the project ships.** AI assistance, including Codex, has been used for implementation, tests, configuration and documentation.

## Where AI may help

- Draft or revise source code, UI styles, tests and tooling.
- Investigate bugs and suggest implementation options.
- Draft, translate or format documentation and interface text for human review.

## How AI has been used in this project

Codex has assisted with the TypeScript/React implementation, combat rules, card and enemy configuration, interface changes, automated tests, debugging, development tooling, and project documentation. It has also assisted with English/Simplified Chinese translation and revisions to environmental descriptions. This use extends beyond documentation.

The [Agent Usage Log](../Agent_Usage_Log.md) records individual tasks and their reported checks. An entry describes the work performed; it does not by itself establish maintainer approval, scientific verification, successful playtesting, or publication permission.

The game uses configured EP, energy, costs and effect durations as gameplay parameters. These values are not measurements of real-world environmental impact. AI suggestions and automated checks do not establish that the game is balanced or educationally effective.

## What requires human judgment

- The maintainer approves game rules, card effects, balance values and educational content.
- Verify climate claims against reliable sources. Record the sources actually consulted and use observed evidence for playtesting results.
- Verify rights and attribution for AI-assisted artwork and other third-party material before incorporating it.

- Do not invent citations, URLs, environmental statistics, participant responses or playtest outcomes. Mark unverified claims and missing sources for follow-up.
- Check translations for meaning as well as numerical accuracy. Both language versions must describe the implemented effect and its timing consistently.
- Keep prototype balance choices and unfinished content visible in [Development Stages](../Stages.md). AI must not independently finalize rules, educational claims, artwork, animation or sound design.

## How we use it responsibly

- Review AI-assisted changes before merging. For code, run the relevant tests, lint and build. For player-facing text, check English and Simplified Chinese against game behavior.
- Keep credentials, private survey responses and personal information out of prompts and public records.
- Record the tool, task, changes and validation when known. Leave unavailable measurements unestimated.

## Review and validation

For implementation changes, run relevant automated tests, `npm run lint` and `npm run build`, and record failures or checks that could not be completed. Tests can check programmed behavior and interface interactions; they do not verify scientific claims, learning outcomes or real-world environmental benefits.

Report browser inspection, physical QR-code testing and observed playtesting separately when they actually occur. Do not describe generated examples, simulations or automated test runs as participant sessions. The maintainer reviews changes and decides whether to merge or publish them; AI assistance does not authorize deployment.

## Attribution, assets and licensing

AI assistance does not establish authorship, ownership, factual accuracy or permission to reuse material. Follow the existing [License Scope](../LICENSE_SCOPE.md), [Asset Rights Inventory](AssetRightsInventory.md), and [Content Rights Inventory](ContentRightsInventory.md). This policy does not expand those licenses or resolve outstanding provenance questions.

The project-wide acknowledgement does not establish how any individual image was created. Record an asset's actual source, AI involvement when known, permission and required attribution before making claims about its origin. See [Generative AI Acknowledgements](../AI_ACKNOWLEDGEMENTS.md) for the overall disclosure.

## Chat logs

The repository uses task summaries in [Agent Usage Log](../Agent_Usage_Log.md). Keep raw conversations private when they contain sensitive information. See the [Generative AI Acknowledgements](../AI_ACKNOWLEDGEMENTS.md) for the project disclosure.

The usage log is not a complete archive of prompts or raw conversations. Record the tool, task, changed files, validation, limitations and human review status when known. Model identifiers, token counts and elapsed times that cannot be obtained must be recorded as `Unavailable`, without estimates. Do not retrospectively invent missing records or mark pending review as completed.

Before sharing excerpts, remove credentials, personal information and private survey data. Course-specific disclosure requirements must be checked against the actual assignment instructions; this policy does not claim that every submission requirement has been satisfied.

## Log of AI use

The linked log is the ongoing record. The row below identifies the entry for this policy.

| Date | Document | Tool | What AI helped with | Usage record | Reviewed by |
| --- | --- | --- | --- | --- | --- |
| 2026-12-06 | AI Use Policy | Codex | Drafted the policy and synchronized the open-source status | [Task entry](../Agent_Usage_Log.md#2026-12-06--document-public-repository-status-and-ai-use) | Pending maintainer review |
| 2026-12-06 | AI Use Policy expansion | Codex | Clarified actual development use, content verification, validation limits, asset provenance and log practices | [Task entry](../Agent_Usage_Log.md#2026-12-06--expand-ai-use-policy) | Pending maintainer review |
