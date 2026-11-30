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

### Run with Docker

Published image: [Docker Hub repository and tags](https://hub.docker.com/r/devfate/seg4105-group6-restaurant-scheduling/tags).
Version `1.0` and `latest` target Linux ARM64 and AMD64.

```sh
docker run --rm -p 8080:8080 devfate/seg4105-group6-restaurant-scheduling:1.0
```

Open <http://localhost:8080>. Stop the container with Ctrl+C. The image uses
Python 3.12 and runs as a non-root user. No third-party packages are required.

Build and test from source:

```sh
docker build -t restaurant-scheduling:1.0 .
docker run --rm -p 8080:8080 restaurant-scheduling:1.0
```

See the [container release procedure](docs/DEPLOYMENT.md) for publishing and
fresh-pull verification. This is a lab/demo server; entries remain temporary.

## Documentation

- [Software Components](docs/COMPONENTS.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [Development Methodology](docs/METHODOLOGY.md)
- [Container Deployment](docs/DEPLOYMENT.md)
- [Lab 8 Validation Results](docs/VALIDATION.md)
