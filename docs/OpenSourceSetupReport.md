# Open Source Setup Report

## Educational-text authorization update (2026-12-06)

The maintainer explicitly authorized CC BY 4.0 for original game educational text in English and Simplified Chinese. [LICENSE_SCOPE.md](../LICENSE_SCOPE.md) lists exact fields and document reproductions; [LICENSE-CONTENT.md](../LICENSE-CONTENT.md) provides the notice, official terms and collective attribution. Original implementation remains MIT. This supersedes earlier blanket statements that all educational text lacks a selected license. Historical records and pending provenance evidence remain intact; authorization is not independent proof of individual authorship or third-party permission. Images, third-party excerpts, survey wording and other course/design/document prose remain outside this grant.

Review date: 2026-12-04 (America/Los_Angeles). Repository: [chainedzom/Climate-Clash-PVE](https://github.com/chainedzom/Climate-Clash-PVE). This report records executed work separately from proposals. GitHub visibility and merge status were verified on 2026-12-06.

## Public repository status (2026-12-06)

GitHub reports public visibility and default branch `main`. The comparison API confirms that preparation commit `5dc72e7` is an ancestor of `main`. CI, Dependabot configuration and community templates are on the default branch. Individual non-code permissions, historical identity review and deployment settings remain tracked separately. The [AI Use Policy](ai-policy.md) links to the existing usage log.

The sections below preserve the earlier private setup record.

## Historical private preparation branch handoff

The owner authorized pre-commit review and a new branch commit/push. The preparation branch is codex/open-source-setup; main and repository visibility remain unchanged. The previous no-commit/no-push statements below record earlier work only. CI now also runs on pushes to this preparation branch so hosted validation does not require a merge or PR. Actual remote results are reported after push. Dependabot configuration and default community templates take effect after merge to the default branch. Remaining non-code permissions, historical identity disclosure and Vercel security review are publication gates, not blockers to this private preparation push. Existing Vercel integration may automatically create a preview for a non-production branch; no production deployment or manual deployment is requested.

## Current follow-up status — supersedes the initial audit below

- **Completed:** the owner confirms all software development/code implementation and chooses MIT for original source code they may license. They explicitly confirmed the public copyright credit **Yuxuan Wang**. LICENSE contains only that code rights holder. LICENSE_SCOPE.md excludes non-code materials, including narrative/educational text embedded in source files; package metadata points to that scope rather than claiming a blanket MIT grant for every resource.
- **Completed:** both READMEs distinguish Software Development and Maintenance from Project Contributors and retain Generative AI Acknowledgements. Team members contributed ideation, suggestions, discussions and improvement directions, not direct code writing, according to the owner. The maintainer confirms public attribution consent for Joshua Chin, Devin Lee and Hanyin Liu; these names replace the collective placeholder. Individual roles are not inferred and GitHub accounts/links remain optional. docs/Contributors.md records the separate attribution and material-permission fields.
- **Completed / review pending:** independent non-code rights review, a SHA-256 inventory of all 51 tracked public assets and an inventory of 43 content-bearing source/document paths. Selected PNG text/EXIF and JPEG EXIF markers were checked without displaying their contents. These inventories identify work to clear, not permission already obtained. No assets, narratives, card designs or historical commits were changed to clear a checklist.
- **Completed:** upgraded Vitest and @vitest/coverage-v8 together from 3.2.7 to exactly 5.1.2 after checking official [migration requirements](https://vitest.dev/guide/migration/). Vite remains 7.3.7; no core stack change. Current npm audit reports **zero** affected packages, superseding the seven remaining findings in the baseline below. Node engine requirements are explicit: ^22.12.0 || ^24.0.0 || >=26.0.0.
- **Completed:** CI runs npm ci, lint, the full suite with V8 coverage, and build/typecheck. Test worker concurrency is capped at two after an initial coverage run hit the existing five-second test limit under parallel load; no assertion or timeout was weakened. Hosted CI execution remains pending commit/push/merge; it has not been represented as passing.
- **Verified:** the ordinary 261-test suite, lint and build pass after the dependency upgrade. Final coverage and post-configuration verification are recorded in the follow-up validation below.
- **Pending Approval / Manual Action Required:** non-code content permission, historical identity disclosure and Vercel fork/environment review remain open. Final Public visibility requires a separate explicit approval. The previous temporary decision to omit LICENSE is superseded by the owner's MIT authorization; non-code permission is still unresolved.
- No Git history rewriting, fabricated commits, Co-authored-by trailers, collaborator grants, remote push, deployment, release, tag or visibility change performed for this follow-up. Existing approved Dependabot settings remain unchanged.

## Follow-up validation

- Verified: final normal npm ci clean install succeeded with 261 packages installed and zero audit findings. npm 11 reported an esbuild install-script approval warning; no blanket script approval was granted. TypeScript/Vite production build passed again after clean installation. No claim is made that every dependency lifecycle script executed.

- Verified: Vitest 5.1.2 full ordinary suite 261/261; V8 coverage suite 261/261 with two workers. Coverage: statements 96.89%, branches 93.94%, functions 95.86%, lines 97.47%. Coverage instrumentation changed across major versions, so these percentages are not a direct comparison with older reports.
- Verified: ESLint, TypeScript/Vite build, configuration YAML parsing, documentation relative links and lockfile/package metadata consistency. Initial coverage run had one 5-second timeout under higher parallel load; two-worker run passed with the existing limit unchanged.
- Verified: npm audit reports 0 info/low/moderate/high/critical vulnerabilities after the upgrade. No security scanning result establishes permission to publish non-code material.

The remaining sections record the **initial setup baseline**, including historical pending-license and vulnerability findings. Use the follow-up status above for current decisions.

## Initial state — Verified

- React 19, strict TypeScript, Vite 7, Vitest 3, Testing Library, ESLint and npm; static single-player environmental card-game prototype. package.json is private and version 0.1.0; no npm publication is intended.
- GitHub PRIVATE, owner chainedzom, authenticated user chainedzom with ADMIN. Only listed collaborator is the owner/admin. Default/current branch main; main is not protected. Other branches: feature/Levels_FrontEnd_design, feature/base_rule_develop, feature/card_anime, feature/card_design, fix/unexpected_shaking, vercel/install-vercel-web-analytics-i-0m3ap6. No separate test branch identified.
- Initial worktree: only untracked user-provided OpenSource.md. No LICENSE, community templates, .github directory or Actions workflows on main. No releases or tags found. Existing labels already covered bug, enhancement, documentation, question, accessibility and common triage states.
- Issues and Projects enabled, Wiki and Discussions disabled. All three merge strategies enabled; automatic branch deletion disabled. These settings remain unchanged.
- Actions enabled, allowed_actions=all; default token read-only and workflows cannot approve PR reviews. No deploy keys or repository webhooks listed. GitHub App installation API returned 404; app grants were not verified. User plan response did not expose a plan name. Ruleset/protection APIs return 403 requiring Pro or public visibility; no paid plan was enabled.
- Vercel connector verified project climate-clash-pve, Vite, Node 26.x, latest production deployment READY, with climate-clash-pve.vercel.app among its domains. SSO protection is all_except_custom_domains; password protection disabled. Production branch, fork deployment authorization, environment scoping and deployment-log redaction were not exposed by the project response and remain unverified. No Vercel configuration or deployment changed.

## Classification and implementation plan

| Category | Finding / action |
| --- | --- |
| Already configured | Lockfile, strict TypeScript, tests, lint/build, English-first bilingual UI, ignored local environment/deployment files, read-only Actions default token, existing Vercel hosting. |
| Required | Local contribution/feedback/CI documentation implemented; settle licensing and asset provenance, remaining development-tool vulnerabilities and deployment security review before publication. |
| Recommended | Dependabot alerts/security PRs enabled with explicit approval; after public release protect main using a PR and CI gate without requiring another human reviewer. |
| Optional | Discussions, social preview and curated screenshot once useful and rights-cleared; no new visual assets generated. |
| Not Applicable | Backend/database secret templates, package publishing, containers, release assets and a new deployment pipeline for this frontend-only prototype. |
| Needs confirmation/manual review | LICENSE, course and asset permissions, historic personal emails, security permission changes beyond approved Dependabot features, public visibility, tags/releases, Vercel integration permissions. |

Implementation order: audit → safe local configuration → local validation → approved remote settings → resolve publication blockers → explicit public-release approval → public-only security/branch rules. The task currently stops before publication; the owner explicitly deferred LICENSE.

## Local changes — Completed

- .github/workflows/ci.yml: main pushes and pull requests; npm ci, lint, tests, build/typecheck; read-only contents permission, no secrets or deployment, cancellation of superseded runs, 15-minute timeout. Official checkout/setup-node v4 commits resolved directly from Git remotes and pinned by SHA. No pull_request_target. Node 22. Private-repository Actions may consume included minutes; billing limits must remain under owner control, with no paid service enabled by this task.
- .github/dependabot.yml: weekly npm and GitHub Actions updates with conservative open-PR limits. Does not auto-merge.
- Three Issue forms for bugs, features, general/documentation feedback; blank issues retained; PR checklist. No invented CODEOWNERS or labels for unspecified priorities.
- CONTRIBUTING.md, SECURITY.md, SUPPORT.md, README.en.md, AI_ACKNOWLEDGEMENTS.md and THIRD_PARTY_NOTICES.md; existing Chinese README preserved and linked to English to honor AGENTS.md. No replacement or migration of root project documents.
- .gitignore deduplicated environment rule and added logs, local tools, common OS files and private-key extensions; ESLint excludes local tools. No unnecessary .env.example because application code requires no environment variables.
- Compatible npm audit fix updated package-lock.json within declared ranges. No forced major upgrade. Updated two obsolete artwork test expectations: Runoff Surge is currently EnemyAction_026; Card_028 now has real artwork. Existing fallback error test remains. Game code/assets/rules unchanged.
- Stages.md and English Agent_Usage_Log.md updated. OpenSource.md remains the user's original untracked file.

## GitHub changes — Completed / Verified

1. Description: “A bilingual environmental education PvE card-game prototype for UCSD students and nearby communities, built with React and TypeScript.”
2. Topics: environmental-education, card-game, react, typescript, vite.
3. Added feedback label; retained existing labels.
4. With explicit user approval, enabled Dependabot vulnerability alerts and automated security fixes. Alerts endpoint returned success; security-fixes endpoint reports enabled=true, paused=false. No auto-merge enabled.

No commit, push, PR, release, tag, public-visibility change, collaborator change, branch rule or merge-policy change performed. Local workflow/templates are not active on GitHub until committed and merged. GitHub CLI installed portably in ignored .local-tools and authenticated through official device flow; no token was printed or added to Git.

## Security and privacy — Partial; publication blocked

- Inspected all 57 commits reachable from local refs: 535 distinct text blobs scanned for private-key headers, GitHub token patterns, AWS access-key patterns and quoted credential assignments. No matches; no historical .env, .vercel, node_modules, dist, coverage or private-key paths found by the path check. This heuristic does not prove absence of all secrets, PII or copyright issues. Unfetched refs, remote-only deleted objects and PR refs are outside this scan.
- 57 binary versions skipped by text scanning. Current public assets include 48 PNG and 3 JPG files. Ownership/license records are missing. Human review must inspect historical images, visible text, QR destination and any embedded metadata. No legal permission inferred from filenames or user upload.
- Two distinct non-noreply commit email identities exist; values withheld. Names/emails in Git author/committer metadata become public with history. Owner must approve disclosure or separately authorize cleanup; no history rewritten.
- .env.local and .vercel exist locally and are ignored, with no tracked copies found. Values were not displayed. No application environment reads beyond Vite BASE_URL found. Google Forms survey links in App.tsx are intended external endpoints but their publication and data handling need owner review. Agent logs and Setup/Ideas/design documents may disclose course/team work and require review.
- Initial audit: 15 affected package entries (11 moderate, 1 high, 3 critical). Compatible fix leaves 7 (5 moderate, 2 critical): Vitest, tinypool, @vitest/mocker, coverage-v8, glob, minimatch and test-exclude. These are development/test tools, absent from static production runtime dependencies; production-only audit reports zero. Relevant triggers include test-server exposure, attacker-controlled mocks/options and filesystem traversal. Do not expose development/test servers to untrusted networks or give fork CI secrets. Development risk is real even though the production bundle is not a server.
- Remaining npm remediation proposes Vitest/coverage 5.1.2, a major upgrade requiring a migration and regression check. It was not forced into this configuration task. Critical development-tool findings remain a release blocker pending remediation or an informed owner decision.

## License selection — Pending Approval

No LICENSE added per explicit user instruction. Recommendation after rights clearance: MIT for original code because it is a small educational frontend with low contribution overhead. License scope for assets must be explicit and independently authorized. This recommendation is not a legal determination.

| Candidate | Commercial use / modification / redistribution | Closed-source derivatives | Attribution / license retention | Patent grant | Network-only source obligation |
| --- | --- | --- | --- | --- | --- |
| MIT | Permitted under terms | Permitted | Copyright and license notice | No explicit grant | No |
| Apache-2.0 | Permitted under terms | Permitted | Notices, license and change notices; applicable NOTICE retained | Explicit, with termination provisions | No |
| BSD-3-Clause | Permitted under terms | Permitted | Notices and non-endorsement condition | No explicit grant | No |
| MPL-2.0 | Permitted under terms | Larger work may be closed; covered file changes remain open on distribution | Covered-source notices and license | Explicit | No |
| GPL-3.0 | Permitted under terms | Distributed covered derivative must meet copyleft/source terms | Notices, license and corresponding source obligations | Explicit | No network-only trigger |
| AGPL-3.0 | Permitted under terms | Covered derivatives meet copyleft terms | GPL-style duties, plus modified network-interaction source offer | Explicit | Yes, for relevant modified network-interactive versions |

Official license references: [Choose a License](https://choosealicense.com/licenses/), [MIT](https://choosealicense.com/licenses/mit/), [Apache](https://choosealicense.com/licenses/apache-2.0/), [MPL](https://choosealicense.com/licenses/mpl-2.0/), [GPL](https://choosealicense.com/licenses/gpl-3.0/), [AGPL](https://choosealicense.com/licenses/agpl-3.0/), [BSD](https://choosealicense.com/licenses/bsd-3-clause/).

Dependency metadata includes MIT, Apache, ISC, BSD, BlueOak, Python and CC-BY licenses (see THIRD_PARTY_NOTICES.md). Preserve applicable upstream licenses, attribution and NOTICE files. Full redistribution compatibility is not signed off; authorship and course/third-party/AI artwork provenance remain unresolved. AUTHORS, CONTRIBUTORS and NOTICE were not fabricated.

## Verification

- Completed: locked dependency installation with npm ci --ignore-scripts. Initial sandbox install failed EPERM; retry with permission succeeded. Lifecycle-script behavior was not exercised locally; CI uses normal npm ci.
- Verified: 23 files / 261 tests passed, ESLint passed, TypeScript and Vite production build passed after compatible dependency updates and assertion corrections.
- Verified: local development homepage and src/main.tsx returned HTTP 200; temporary server stopped. No browser visual inspection or QR scan performed.
- Verified: workflow action SHAs resolve upstream; workflow and Issue form structure reviewed. Hosted workflow execution and branch required-check compatibility are pending merge; no build badge or green hosted-CI claim added.
- Verified: all six YAML configuration/form files parsed with js-yaml; newly authored documentation has no broken relative file links; final git diff --check passed.
- Verified: production dependency audit zero; full audit still 7 as above. Git diff and ignore rules checked; private values excluded from output. GitHub access-dependent links are not represented as publicly available yet.

## Pending work and exact settings paths

| Status | Task / path |
| --- | --- |
| Pending Approval | Confirm LICENSE choice, author/asset/course permissions and history identity disclosure. Do not publish until resolved. |
| Failed / Blocked | Private main protection unavailable under current API entitlement (403). After public approval: repository Settings → Rules → Rulesets → New branch ruleset → target main; require PR, check CI / Lint, test and build once observed, resolve conversations, block force-push/deletion. Use zero required approvals for the sole maintainer; review bypass explicitly with owner. Do not enable rules before CI is active. |
| Manual Action Required | Settings → Integrations → GitHub Apps and account Settings → Applications → Installed GitHub Apps / Authorized OAuth Apps. Review Vercel and CLI scope; installation API did not establish grants. Do not remove integrations blindly. |
| Manual Action Required | Vercel project → Settings → Git: verify production branch main and Git Fork Protection / authorization for fork previews. Settings → Environment Variables: review names, targets and separation without publishing values. Inspect deployment logs privately. No production credentials for untrusted fork code. |
| Manual Action Required | After publication, Settings → Advanced Security (or Code security): review dependency graph, secret scanning/push protection, private vulnerability reporting and free CodeQL availability. No paid feature should be enabled. GitHub changes menu labels over time. |
| Pending Approval | Public release: Settings → General → Danger Zone → Change repository visibility. Requires a separate explicit approval after blockers are resolved. |
| Pending Approval | Future tag/release: use Releases → Draft a new release only after owner agrees version and content. No release timetable promised. |
| Completed | Keep Discussions/Wiki disabled, keep existing Projects/merge settings, homepage and Vercel pipeline; these do not need expansion for current project scale. |

[GitHub ruleset availability](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository) explains public Free vs private paid availability. [Private reporting](https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/configure-vulnerability-reporting/configure-for-a-repository) requires a public repository. A separate CodeQL/dependency-review workflow was deferred while the repository is private and entitlement is unverified; no nonfunctional paid workflow created. A custom secret-scanning workflow was not used as a substitute for a full rights/privacy review.

## Access and feedback after publication

- [Project](https://github.com/chainedzom/Climate-Clash-PVE) / [demo](https://climate-clash-pve.vercel.app)
- [Bug](https://github.com/chainedzom/Climate-Clash-PVE/issues/new?template=bug_report.yml) / [feature](https://github.com/chainedzom/Climate-Clash-PVE/issues/new?template=feature_request.yml) / [feedback](https://github.com/chainedzom/Climate-Clash-PVE/issues/new?template=feedback.yml)
- [PRs](https://github.com/chainedzom/Climate-Clash-PVE/pulls) / [releases](https://github.com/chainedzom/Climate-Clash-PVE/releases)

Templates require merge; repository links currently require access. Discussions remains disabled. No website feedback UI was added without the requested design confirmation. No fabricated screenshots, badges, roadmap milestones, changelog releases, copyright holder or contact address.

## Maintenance and rollback

Review Dependabot weekly, run CI before merging, audit dependencies and rights before release, and never auto-merge security fixes without tests. Keep the existing Stages history as the development record rather than inventing a release changelog.

All local edits are uncommitted and reviewable in git diff; remove only the newly added configuration/docs and revert selected tracked hunks to undo them, preserving OpenSource.md and unrelated work. Lockfile changes can be reverted then dependencies restored with npm ci. Remote rollback: restore original description “A card game in topic of Climate Change”; remove only five added topics and the new feedback label if unused. With explicit approval, disable the two Dependabot settings to restore their initial disabled state. Existing remote topics were initially empty. No history rewrite or deployment rollback is needed. Public repositories can be copied/forked; later making one private cannot recall those copies. A future license grant may remain effective for copies already received. Review history, contributor expectations, integrations and visibility-related permission effects immediately before public approval.
