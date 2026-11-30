# Development Methodology

SEG 4105 | Group 6 | Restaurant Shift Scheduling System

The workflow below distinguishes current lab practices from planned quality
targets; it does not claim an automated test suite already exists.

## 1. Software Development Lifecycle (SDLC)

- **Framework:** Iterative and incremental. The current increment demonstrates
  employee availability; the full scheduling workflow is a future increment.
- **Planning & tracking:** Use GitHub Issues for acceptance criteria and owners.
  Issue #2 tracks the technical documents and README index. No GitHub Project
  board is currently configured; add one when the backlog requires it.
- **Cycle:** Define a small task, implement on a branch, run relevant checks,
  inspect the PR diff, merge and synchronize local `main`.

## 2. Version Control & Branching Strategy

- **Workflow:** GitHub Flow with short-lived branches from updated `main`.
- **`main`:** Shared, runnable baseline. Validate before merging unfinished work.
- **Branches:** `feature/*`, `fix/*` and `docs/*` isolate functionality, fixes and
  documentation. This lab uses `feature/add-documentation` for the first README
  and `docs/architecture-and-methodology` for these specifications.
- **Commit convention:** Short, descriptive subjects with `docs:`, `feat:`,
  `fix:` or `test:` prefixes. Earlier lab commits use `Docs:`. Keep related
  changes together and exclude secrets and local caches.
- **Publish & cleanup:** Push a branch and open a PR with a summary and validation
  evidence. Include `Closes #<number>` when its acceptance criteria are met.
  After merging, delete the remote branch, pull `main` and delete the merged
  local branch. Deleting the original remote feature branch is optional in
  the handout.

## 3. Code Review & Definition of Done (DoD)

1. Changed code runs locally and intended behavior has been checked.
2. Relevant syntax checks, tests and manual scenarios pass. Record actual
   commands/results; do not claim nonexistent unit/integration suites passed.
3. README and `/docs` match the implementation. Relative links resolve and
   Mermaid renders on GitHub.
4. Submit a PR with a description and inspect every changed file before merging.
   Request a teammate's review when available. Self-inspection is not an
   independent approval. The initial README PR has no recorded GitHub review;
   this standard does not retroactively claim otherwise.
5. Acceptance criteria are satisfied, the PR is merged, linked issues close,
   and local `main` is synchronized with the remote.
6. A container release runs from both a local build and a fresh Docker Hub pull,
   with the versioned and `latest` tags available remotely.

## 4. Testing & Quality Assurance Strategy

### Current checks

- **Syntax:** `python3 -m py_compile server.py` and
  `node --check public/availability.js`. Node.js is a developer check tool,
  not an application runtime dependency.
- **HTTP/system:** Start the server; verify `/` and `/availability.js` return
  HTTP 200, while an unknown path returns HTTP 404.
- **Browser:** Check a valid entry, form reset, focus restoration and the empty
  state. Check missing required fields, a whitespace-only name, equal start/end
  times and an end time earlier than the start time. A name containing markup
  must display as literal text. Reload must discard entries as the page states.
- **Container integration:** Build and run with host port 8080 mapped to container
  port 8080; repeat HTTP/browser checks. Push `1.0` and `latest`, remove local
  image references, then verify the image pulled from Docker Hub runs.

### Unit testing and coverage target

There is no automated unit-test suite or measured coverage in this prototype.
For future Python scheduling rules, use standard-library `unittest` and target
at least 80% statement coverage of the business-logic module. Explicitly test
availability conflicts, role requirements, overlapping shifts and weekly hour
limits. Add browser automation as the UI expands. These are planned targets,
not claimed test results for the current static prototype.
