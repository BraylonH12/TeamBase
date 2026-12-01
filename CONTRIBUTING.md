# Contributing

## Branching and naming

Use branch names in the format below:

- `feat/...` for features
- `fix/...` for bug fixes
- `docs/...` for documentation updates
- `test/...` for tests and coverage work

Examples:

- `feat/rsvp-workflow`
- `fix/login-rate-limit`
- `docs/qa-plan`
- `test/integration-flow-coverage`

## Commit message convention

Use Conventional Commits:

- `feat: add RSVP workflow`
- `fix: reject malformed JWTs`
- `docs: update QA plan`
- `test: add PGlite integration coverage`
- `chore: update dependency overrides`

## Pull request requirements

- Open a PR with a clear summary and testing notes.
- Require one approval from the other team member before merging.
- Keep the PR focused on one area of work.
- Ensure the branch is passing tests before requesting review.

## Definition of Done

A change is done only when:

- `npm test` passes.
- Any behavior change is documented.
- Security-sensitive changes are checked for auth, validation, and dependency impact.
- The relevant docs are updated and the PR reflects the work accurately.

See [docs/QA_PLAN.md](./docs/QA_PLAN.md) for the project QA checklist.

## Continuous integration

Run `npm ci`, `npm run lint`, and `npm test` locally with Node.js 24 before opening a pull request. GitHub Actions runs lint, the Node test suite, and a Docker Compose smoke test on every pull request.

A repository administrator can enable merge blocking after GitHub Actions reports the new checks. In **Settings > Rules > Rulesets**, create or update an active branch ruleset targeting `main`. Enable **Require a pull request before merging** and **Require status checks to pass before merging**. Add these checks and select GitHub Actions as their source when available.

- `TeamBase lint`
- `TeamBase tests`
- `TeamBase Compose smoke test`

Keep the bypass list empty if the checks should apply to everyone. See [GitHub's repository ruleset instructions](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository).
