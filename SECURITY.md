# Security

This is a frontend prototype without accounts, a backend or a database. No maintained release series or security-response SLA has been established. Fixes are evaluated against the current default branch.

Do not post credentials, personal data or exploit details in public issues. If GitHub private vulnerability reporting is enabled, use the repository's **Security → Report a vulnerability** button. Its availability has not yet been verified. If unavailable, open an issue containing only a request for a private reporting channel, without the vulnerability details. A dedicated private contact is not yet published.

Never put secrets in Vite client environment variables: browser bundles are public. Keep `.env.local` and `.vercel/` out of Git. Rotate exposed credentials before discussing history cleanup; history rewriting requires maintainer approval. Do not run fork code with deployment credentials or use privileged `pull_request_target` workflows for untrusted changes.
