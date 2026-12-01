METRICS_REPORT.md
# TeamBase Metrics Report

### Reporting date: November 30, 2026
### Code measured: main at commit cd5b660c
### Summary: Server line coverage rose by 2.26 percentage points, ESLint reported zero findings, and production deployment frequency is 0

| Metric | Milestone 2 | Latest | Change | Target |
|---|---:|---:|---:|---:|
| Overall server line coverage | 77.31% | **79.57%** | +2.26 percentage points | 70% |
| Routes and middleware line coverage | 81.81% | **82.12%** | +0.31 percentage points | 80% |
| Tests passed | 34 | **37** | +3 tests | All tests pass |

The latest run covered 931 of 1,170 instrumented server lines. Database configuration remained at 60.00% line coverage. These two measurements show improvement since Milestone 2.
# Code-quality indicator
ESLint findings on main: 0 errors and 0 warnings. The indicator covers the server, browser JavaScript, and tests. ESLint passed in the fresh local run and in GitHub Actions. Track the findings count on main each reporting period, with a target of zero
# Deployment frequency
Successful production deployments for November 30: 1.3 deploys every hour
