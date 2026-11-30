# Lab 8 Release Validation

Performed November 29, 2026 (America/Toronto).

## Documentation

- Python compilation and JavaScript syntax checks passed.
- README documentation links resolve to existing files.
- GitHub rendered the Mermaid diagram in `ARCHITECTURE.md`.
- Documentation PR #3 was merged; its `Closes #2` reference closed issue #2.
- The PR diff was inspected. No independent teammate approval is claimed.

## Container release

- `docker build -t restaurant-scheduling:1.0 .` succeeded.
- The local image ran on port 8080 and served the expected HTML and script.
- Only the manifest, server and two public files were present under `/app`.
- Container UID was `10001`; no runtime dependency installation was required.
- `docker login` succeeded using the existing `devfate` account.
- Both `1.0` and `latest` were tagged and pushed. A subsequent multi-platform
  build published the final Linux AMD64/ARM64 release under both tags.
- Docker Hub's public Tags page displayed both tags and architectures.

Final image-index digest:

```text
sha256:e5e5cff468de4cc25af700bedb940ce28c0b55ebe00e82e01e577c2b47ebf1d1
```

## Fresh-pull execution

The local test container was stopped and removed. The local build tag and both
Docker Hub tags were removed with `docker rmi`; image inspection confirmed all
three references were absent before remote execution.

```sh
docker run -d --pull=always --name lab8-remote-verification \
  -p 127.0.0.1:8080:8080 \
  devfate/seg4105-group6-restaurant-scheduling:latest
```

Docker reported `Downloaded newer image` with the final index digest above.
The ARM64 image ran on Apple Silicon. An additional pull/run of `1.0` with
`--platform linux/amd64` was checked on port 8081 using Docker emulation.

| Check | Local build | Fresh ARM64 pull | AMD64 under emulation |
| :--- | :--- | :--- | :--- |
| `GET /` returns HTTP 200 and expected page | Pass | Pass | Pass |
| `GET /availability.js` returns HTTP 200 and expected script | Pass | Pass | Pass |
| Unknown path returns HTTP 404 | Pass | Pass | Pass |
| Container runs as UID 10001 | Pass | Pass | Pass |

## Browser scenarios

- Missing required fields were blocked.
- A whitespace-only employee name produced `Enter an employee name.`
- Equal start/end times and a reversed interval were rejected.
- A valid entry displayed the trimmed name, date and interval; the form reset,
  the empty state disappeared and focus returned to the name field.
- On the freshly pulled image, `<b>Remote Test</b>` displayed literally, with
  no nested markup element created.
- Reloading the page cleared entries and restored the empty state.

These are syntax, HTTP integration and browser interaction checks. No automated
unit-test suite or measured coverage is claimed.
