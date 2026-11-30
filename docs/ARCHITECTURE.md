# System Architecture

SEG 4105 | Group 6 | Restaurant Shift Scheduling System

## 1. Architectural Style

- **Pattern:** Client-server prototype with static-file serving and browser-side
  presentation and validation.
- **Rationale:** Python's standard library and native browser APIs support the
  small availability demonstration without additional packages. Separate HTML,
  JavaScript and serving code keep responsibilities easy to inspect and package.
- **Scope:** This describes the checked-in prototype. A scheduling service,
  authentication and a persistent data layer are not implemented.

## 2. Component Interaction Diagram (Mermaid)

```mermaid
flowchart LR
    User[Employee] -->|Enter availability| Form[HTML availability form]
    Files[Files in public directory] -->|Read static files| Server[Python HTTP server on port 8080]
    Server -->|Serve HTML and JavaScript| Form
    Form -->|Submit event| Validation[Browser validation and availability.js]
    Validation -->|Invalid input| Message[Browser validation message]
    Validation -->|Valid input| Entries[Availability list in page DOM]
    Entries -->|Reload page| Reset[Entries discarded]
```

The diagram has no database or submission API because neither currently exists.

## 3. Data Flow & Execution Lifecycle

1. **Ingestion:** `python3 server.py` resolves `public/` relative to the script
   and starts `ThreadingHTTPServer` on `0.0.0.0:8080`. The browser requests the
   HTML and JavaScript, then the employee fills in the form.
2. **Processing:** The submit listener prevents default network submission.
   Native constraints check required fields. JavaScript rejects whitespace-only
   names and an end time not later than the start time. Editing inputs clears
   previous custom validation messages.
3. **Response and state:** Invalid input triggers browser validation feedback.
   Valid input creates an `li` using `textContent`, appends it to the list,
   hides the empty state, resets the form and focuses the name field. State is
   held in the page DOM only; reload discards it.
4. **Shutdown:** Stopping the Python process ends HTTP serving. There is no
   persistent application state to flush or restore.

## 4. Architecture Decision Records (ADRs)

### ADR-01: Standard-library static server

- **Context:** The page needs HTTP delivery but has no backend business logic.
- **Decision:** Use `SimpleHTTPRequestHandler` and `ThreadingHTTPServer`, serving
  only `public/`.
- **Benefits:** Minimal setup and runtime dependencies, a simple container
  startup command, and separation of static assets from serving code.
- **Trade-offs:** No authentication, persistence or scheduling API. The demo
  server must be replaced or supplemented for production deployment.

### ADR-02: Temporary, browser-local entries

- **Context:** This increment demonstrates availability collection and validation.
- **Decision:** Store displayed entries in the DOM without network/storage writes.
- **Benefits:** Immediate feedback and no database setup.
- **Trade-offs:** Entries cannot be shared and are lost on reload. Durable
  storage and an authenticated API remain future work.
