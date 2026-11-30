# Software Components

SEG 4105 | Group 6 | Restaurant Shift Scheduling System

## 1. Component Inventory

The current application is an employee availability prototype: a static web page
served by Python. The weekly scheduling workflow in the README is planned work.

| Component / Module | Directory / File Path | Primary Responsibility | Key Dependencies |
| :--- | :--- | :--- | :--- |
| Availability page | `public/index.html` | Defines employee, date and time inputs, native required-field constraints, inline styling, the empty state and availability list. | Browser HTML/CSS; `availability.js` |
| Validation and display | `public/availability.js` | Rejects blank names and invalid time intervals; displays valid entries; resets the form and restores focus. | Browser DOM, events and constraint-validation APIs; page elements |
| Static HTTP server | `server.py` | Serves `public/` on `0.0.0.0:8080` using a threaded request handler. | Python standard library: `functools`, `http.server`, `pathlib` |
| Project metadata | `pyproject.toml` | Records name, version, description and minimum Python version (`>=3.9`). | Python; no third-party runtime dependencies |
| Version-control exclusions | `.gitignore` | Excludes local environments, secrets, bytecode, build output, logs and macOS metadata. | Git |
| Container runtime definition | `Dockerfile` | Packages the server and static page with Python 3.12, exposes port 8080 and starts the app as a non-root user. | Docker; official `python:3.12-slim` image |
| Container build exclusions | `.dockerignore` | Excludes source-control metadata, documentation, secrets and local caches from the build context. | Docker build |

## 2. External Interfaces & APIs

### Input interfaces

- `GET /` loads the form; `GET /availability.js` loads its behavior.
- The form accepts a required employee name (maximum 80 characters), date,
  start time and end time on that date.
- `python3 server.py` starts the server on fixed port 8080.

### Output interfaces

- The server returns static HTML/JavaScript and writes startup/request logs.
- Successful submissions display the trimmed name, date and time interval in a
  text-only list item, clear the form, hide the empty state and restore focus.
- Invalid inputs produce browser validation messages.
- Submitting the form does not make a network request. There is no REST API,
  database, file write or browser-storage persistence. Entries exist only in
  the current page's DOM and disappear on reload.

## 3. Future Components

Authentication, employee records, persistent availability, staffing requirements,
schedule generation, conflict checking and schedule publication are planned.
Document their paths and interfaces when implemented. The current Python server
is a lab/demo server, not a production hosting design.
