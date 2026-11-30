# Container Deployment

## Runtime and build choices

- Official `python:3.12-slim` base image; Python 3.12 satisfies `>=3.9`.
- `/app` working directory with the manifest, `server.py` and `public/` copied
  explicitly. `pyproject.toml` declares no third-party dependencies, so there
  is no dependency installation step.
- Non-root UID/GID `10001:10001`; the application only reads static files.
- `EXPOSE 8080` documents the listening port. `-p 8080:8080` publishes it.
- Exec-form `CMD ["python", "server.py"]` starts the server directly.
- `.dockerignore` excludes Git metadata, docs, README, secrets, environments,
  bytecode, dependency directories, build output and logs.

## Build and local verification

From the project root, with Docker Desktop running:

```sh
docker build -t restaurant-scheduling:1.0 .
docker run --rm -p 8080:8080 restaurant-scheduling:1.0
```

Open `http://localhost:8080`, add valid availability, and check invalid input.
The page and `/availability.js` must return HTTP 200; a missing path must return
HTTP 404. Reloading discards entries as documented. Stop the container before
using the same host port again.

## Publish both platforms and tags

The public Docker Hub repository is
[`devfate/seg4105-group6-restaurant-scheduling`](https://hub.docker.com/r/devfate/seg4105-group6-restaurant-scheduling).
Authenticate with the account that can push to this namespace:

```sh
docker login
docker tag restaurant-scheduling:1.0 devfate/seg4105-group6-restaurant-scheduling:1.0
docker tag restaurant-scheduling:1.0 devfate/seg4105-group6-restaurant-scheduling:latest
docker push devfate/seg4105-group6-restaurant-scheduling:1.0
docker push devfate/seg4105-group6-restaurant-scheduling:latest
```

For a portable release supporting Apple Silicon and typical x86 cloud hosts,
publish a multi-platform image index under the same two tags:

```sh
docker buildx build --platform linux/amd64,linux/arm64 --provenance=false \
  -t devfate/seg4105-group6-restaurant-scheduling:1.0 \
  -t devfate/seg4105-group6-restaurant-scheduling:latest --push .
docker buildx imagetools inspect devfate/seg4105-group6-restaurant-scheduling:1.0
```

Both tags should resolve to the same release index and include AMD64 and ARM64.

## Verify a fresh remote pull

After stopping the test container, remove only the image references belonging
to this release. Do not run a global image prune.

```sh
docker rmi restaurant-scheduling:1.0 \
  devfate/seg4105-group6-restaurant-scheduling:1.0 \
  devfate/seg4105-group6-restaurant-scheduling:latest
docker run --rm --pull=always -p 8080:8080 \
  devfate/seg4105-group6-restaurant-scheduling:latest
```

Confirm the pull completes, repeat the HTTP and browser checks, and verify both
tags on [Docker Hub](https://hub.docker.com/r/devfate/seg4105-group6-restaurant-scheduling/tags).
The image is portable; availability data is still held only in each browser page.
