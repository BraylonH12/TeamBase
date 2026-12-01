MAINTENAENCE_PLAN.md
# TeamBase Maintenance Plan
| When | What to do | Owner |
|---|---|---|
| **Before handoff** | Record the public URL, Render service and database names, database expiration date, and both maintainers’ contact details. Verify the homepage, `/api/health`, and signup and login with a test account. | Both maintainers |
| **Every pull request** | Have the other teammate review the change. Check lint, tests, and the Compose smoke test before merging. For authentication, permissions, or schema changes, verify the affected flow explicitly. | GitHub maintainer |
| **After each deploy** | Confirm Render deployed the expected `main` commit. Check the homepage, `/api/health`, and the feature that changed. Record the deploy link and any follow-up issue. | Render owner |
| **Weekly while hosted** | Review open issues, Render deploy failures, dependency alerts, and database expiry. If hosted data must be retained, run the agreed backup process and record when the last restore test passed. | Both maintainers |
| **Before a demo** | Check the public URL, sign-in, and the demo’s main workflow, such as creating a team or viewing a schedule. Keep the local Compose setup ready as a fallback. | Demo lead |
# How users get help
| Priority | Examples | Proposed response target |
|---|---|---|
| **Urgent** | Site outage, suspected data exposure, widespread login failure, or data loss | Start triage as soon as a maintainer sees the report and send a status update that day. |
| **High** | A core feature is broken for some users and a workaround exists | Acknowledge within one school day and share the workaround or next step. |
| **Routine** | Cosmetic bugs, questions, and enhancement requests | Acknowledge within three school days and prioritize at the next team review. |
# What to do when something breaks
1. Confirm the impact. Check the public homepage and /api/health. Test the affected flow with a test account and note when the issue started.
2. Find the cause. Check the latest GitHub Actions run, the deployed commit, Render logs, and database status. Assign one teammate to investigate and the other to handle updates.
3. Restore service. If a recent application deploy caused the issue and the database schema is compatible, roll back to the last successful deploy. If the issue involves database changes or data loss, validate the recovery in a separate database before switching the live app. A rollback from the Render dashboard disables auto-deploys, so verify that After CI Checks Pass is restored after the fix. Render rollback guide
4. Close the incident. Recheck the homepage, health endpoint, and affected workflow. Record what happened, how service was restored, and who owns any follow-up. Update the risk register if the incident exposed a gap.
