# OrangeHRM Playwright Automation Framework

[![OrangeHRM Playwright CI](https://github.com/Dlondo724/orangeHRMPortfolioAutomation/actions/workflows/playwright.yml/badge.svg)](https://github.com/Dlondo724/orangeHRMPortfolioAutomation/actions/workflows/playwright.yml)

A TypeScript and Playwright test automation portfolio project targeting the [OrangeHRM open-source demo](https://opensource-demo.orangehrmlive.com/). The framework combines browser-based functional testing and API testing with reusable Page Objects, business flows, custom fixtures, dedicated assertions, and GitHub Actions continuous integration.

The goal is not just to automate test cases, but to demonstrate a maintainable framework with clear separation of responsibilities, independently executable scenarios, meaningful verification, and useful failure diagnostics.

## Technology stack

- **Playwright Test** for UI automation, API requests, assertions, and reporting
- **TypeScript** for typed framework components and test data contracts
- **Node.js / npm** for dependency management and test commands
- **dotenv** for local environment configuration
- **GitHub Actions** for automated CI execution on Ubuntu

The version ranges declared in `package.json` include `@playwright/test: ^1.48.0`, `typescript: ^5.0.0`, `dotenv: ^16.4.0`, and `@types/node: ^20.0.0`. The lockfile determines installed dependency versions.

## Framework architecture

The framework separates **what a test verifies** from **how the application is operated**:

| Component | Responsibility |
| --- | --- |
| `tests/` | Defines UI and API test scenarios and their expected outcomes |
| `src/pages/` | Encapsulates UI locators and page interactions |
| `src/flows/` | Coordinates reusable multi-step actions such as login and employee creation |
| `src/assertions/` | Centralizes reusable UI verification methods |
| `src/fixtures/` | Provides shared test dependencies through custom Playwright fixtures |
| `src/api/` | Encapsulates API authentication and employee requests |
| `src/data/` | Defines test users and related data |
| `src/types/` | Defines TypeScript contracts for credentials, employee data, and search criteria |
| `src/utils/` | Generates test data, including unique employee names and IDs |
| `.github/workflows/` | Defines CI execution and artifact collection |

Barrel exports (`index.ts`) organize imports across several framework directories.

### Project structure

```text
.github/
  workflows/
    playwright.yml
src/
  api/
    auth.api.ts
    employee.api.ts
    index.ts
  assertions/
    dashboard.assertions.ts
    login.assertions.ts
    pim.assertions.ts
    index.ts
  data/
    users.ts
    index.ts
  fixtures/
    base.fixture.ts
  flows/
    auth.flow.ts
    pim.flow.ts
    index.ts
  pages/
    base.page.ts
    dashboard.page.ts
    login.page.ts
    pim.page.ts
    index.ts
  types/
    credentials.ts
    employee-name.ts
    employee-search-criteria.ts
    navigation-menu-options.ts
    user-menu-options.ts
    index.ts
  utils/
    data-generator.ts
    index.ts
tests/
  api/
    employee.api.spec.ts
  dashboard.spec.ts
  login.spec.ts
  pim.spec.ts
playwright.config.ts
package.json
package-lock.json
tsconfig.json
README.md
```

Local-only files such as `.env`, `node_modules/`, `playwright-report/`, and `test-results/` are excluded from version control.

## Automated test coverage

The current suite contains **21 tests**:

| Area | Tests | Scenarios |
| --- | ---: | --- |
| Employee API | 5 | Employee retrieval, lookup by number or ID, nonexistent employee, required-field validation |
| Dashboard | 3 | User menu, logout, navigation menu |
| Login | 5 | Valid login, missing credentials, invalid credentials |
| PIM | 8 | Navigation, employee creation, searches, editing, deletion, required-field validation |
| **Total** | **21** | UI and API coverage |

Tests use tags including `@smoke`, `@regression`, `@pim`, `@login`, `@dashboard`, `@positive`, and `@negative` to support targeted execution.

## Getting started

### Prerequisites

- Node.js and npm installed
- Git installed
- Access to the OrangeHRM demo environment

### Installation

Clone the repository and install the locked dependencies:

```bash
git clone https://github.com/Dlondo724/orangeHRMPortfolioAutomation.git
cd orangeHRMPortfolioAutomation
npm ci
npx playwright install
```

For a Linux environment requiring browser system packages, use `npx playwright install --with-deps`.

### Local environment configuration

Create a `.env` file in the repository root:

```dotenv
BASE_URL=https://opensource-demo.orangehrmlive.com
ORANGEHRM_USER=your_demo_username
ORANGEHRM_PASS=your_demo_password
```

Use the credentials applicable to the demo environment. **Never commit `.env` or real credentials.** The project loads local values with `dotenv` in `playwright.config.ts`.

## Running tests

| Goal | Command |
| --- | --- |
| Full suite | `npm test` |
| Playwright UI mode | `npm run ui` |
| Full suite with one worker | `npx playwright test --workers=1` |
| API tests | `npx playwright test tests/api/` |
| PIM tests | `npx playwright test tests/pim.spec.ts` |
| Smoke-tagged tests | `npx playwright test --grep @smoke` |
| Regression-tagged tests | `npx playwright test --grep @regression` |
| Run a specific case | `npx playwright test -g "TC-PIM-006"` |
| Repeat a test ten times without retries | `npx playwright test -g "TC-PIM-006" --repeat-each=10 --workers=1 --retries=0` |
| View local HTML report | `npx playwright show-report` |

## Continuous integration

The workflow at `.github/workflows/playwright.yml` runs on:

- Pushes to `main`
- Pull requests targeting `main`
- Manual dispatch from the GitHub Actions interface

The CI job checks out the repository, configures Node.js 22, runs `npm ci`, installs Playwright browsers and system dependencies, executes the test suite, and uploads the HTML report and test-result artifacts.

**CI configuration:**

- `BASE_URL` is stored as a GitHub Actions repository variable.
- `ORANGEHRM_USER` and `ORANGEHRM_PASS` are stored as repository secrets.
- CI uses a single worker to prioritize reproducibility.
- The Playwright configuration enables CI-specific retries, failure screenshots, and traces.

[View workflow runs](https://github.com/Dlondo724/orangeHRMPortfolioAutomation/actions/workflows/playwright.yml)

### Verified CI milestone

On **December 20, 2026**, a GitHub Actions run completed **21/21 tests on the first attempt**, with no flaky tests reported. Total Playwright execution time was approximately **2.8 minutes**.

[View the verified run](https://github.com/Dlondo724/orangeHRMPortfolioAutomation/actions/runs/50664210813)

This is a point-in-time result, not a guarantee that all future runs will pass. The badge above reflects the workflow's current reported status.

## Reporting and debugging

Playwright generates an HTML report with individual test results and durations. GitHub Actions uploads report artifacts for review after CI execution. On failures, Playwright can capture screenshots, traces, and additional test-result context.

Locally, run:

```bash
npx playwright show-report
```

For a saved trace, use:

```bash
npx playwright show-trace path/to/trace.zip
```

In GitHub, open a workflow run and download the `playwright-report` artifact to inspect its contents.

## Design decisions and reliability

- **Layered responsibilities:** Tests describe behavior; Page Objects interact with the UI; flows coordinate operations; assertions verify outcomes.
- **Typed data contracts:** Interfaces make credentials, employee names, and search criteria explicit.
- **Generated employee data:** Unique names and IDs reduce collisions between test runs.
- **Appropriate abstraction selection:** Positive authentication uses a flow that expects dashboard navigation; negative authentication checks rejection without expecting a successful login.
- **Application-aware synchronization:** Employee search selects an autocomplete suggestion, and employee editing verifies the original record before updating it.
- **CI diagnostics:** Reports, screenshots, and traces support investigating failures rather than simply retrying them.

Because the project tests a shared external demo application, network delays, application state, and data changes can affect execution. Flaky tests should be investigated rather than treated as equivalent to clean first-attempt passes.

## Potential future enhancements

- Scheduled regression execution against the demo environment
- Required pull-request status checks and branch protection
- Additional API and negative-path coverage
- Expanded cross-browser verification
- Additional reliability monitoring and test-data cleanup

## Author

**Drew Londo**  
QA Automation Engineer / SDET  
[GitHub: Dlondo724](https://github.com/Dlondo724)

---

*This is an independent automation portfolio project using the publicly accessible OrangeHRM demo application.*
