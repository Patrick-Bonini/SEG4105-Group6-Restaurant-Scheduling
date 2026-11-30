# Restaurant Shift Scheduling System

SEG 4105 · Group 6

A proposed web app for managing weekly shifts at a single-location
restaurant with up to 30 employees. Employees will submit their
availability and view published schedules. Managers will set staffing
requirements, generate a draft schedule, review and edit it, and publish
it after validation.

The scheduling logic will account for employee availability, role
requirements, staffing levels, weekly hour limits, and overlapping shifts.

## Current prototype

The implemented page records employee availability for one date at a time.
It validates names and time intervals and displays entries until the page is
reloaded. Entries are not saved or sent to a backend. Authentication, durable
storage and automatic schedule generation are planned features.

### Run locally

Requires Python 3.9 or later. No third-party Python packages are required.

```sh
python3 server.py
```

Open <http://localhost:8080>. Stop the server with Ctrl+C.

## Documentation

- [Software Components](docs/COMPONENTS.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [Development Methodology](docs/METHODOLOGY.md)
