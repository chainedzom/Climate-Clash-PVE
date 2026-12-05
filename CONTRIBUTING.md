# Contributing

Climate Clash is an early environmental education card-game prototype. Read [AGENTS.md](AGENTS.md), [Stages.md](Stages.md) and [README.md](README.md) before changing it. Original software is MIT-licensed as defined in [LICENSE_SCOPE.md](LICENSE_SCOPE.md). Non-code permissions remain under review; the code license does not license the artwork, narrative, educational text or course materials.

Use Node.js 22.12+ within the 22 series, Node 24, or Node 26+ and npm (22 LTS recommended). Run `npm ci`, then `npm run dev`. Before opening a pull request, run `npm test`, `npm run lint` and `npm run build` (includes TypeScript checks).

Open an issue to discuss substantial changes. Fork the repository when access permits, create a focused branch, and submit a pull request against `main`. Use a concise commit message explaining the change. Include the problem, resulting behavior, validation and any limitations. Do not commit credentials, generated builds or local environment files. Do not deploy as part of a contribution.

Keep game rules independent of React, use strict TypeScript without `any`, and add tests for new mechanics and boundary conditions. All new UI text must support English and Simplified Chinese; language changes must preserve the battle. Update CardDesigns.md whenever card designs change. Update Stages.md, README.md for behavior/configuration changes, and append an English entry to Agent_Usage_Log.md when using an agent. Preserve existing log entries.

Only contribute code and assets you have permission to share. Identify third-party sources and license terms; do not assume web images or course materials are freely reusable. Do not include personal survey responses. AI-assisted contributions require the same review and tests; record assistance without inventing model or usage metrics.

Identify new original software contributions intended for inclusion under MIT and preserve existing third-party notices. Non-code contributions need a separate explicit permission record. Project acknowledgements may use a consenting member's name, nickname or GitHub username without a GitHub account/link. Acknowledgements do not confer copyright, commit co-authorship or repository access; do not create artificial commits or change history to represent them.

Be respectful, provide actionable feedback, and do not harass or disclose private information. Report non-sensitive conduct concerns to repository maintainers through GitHub; no private contact address is currently published. See [SECURITY.md](SECURITY.md) for vulnerability handling.
