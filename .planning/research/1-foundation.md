# Research: Phase 1 (Foundation & Core)

## Objective
Determine the best technical stack for a modern, robust CLI/TUI application with internationalization support.

## Key Decisions

### 1. TUI Framework: Ink (React)
**Decision:** Use `ink` (React for CLI).
**Rationale:**
- **Declarative UI:** Building complex, stateful UIs (like a combat tracker) is significantly easier with React's component model than imperative widget libraries (`blessed`).
- **Modern Ecosystem:** TypeScript support is first-class.
- **Component Reusability:** Can create reusable components for Tables, Lists, and Modals.
- **Community:** Active maintenance and modern documentation.

**Trade-offs:**
- Requires a build step (transpilation).
- Heavier runtime than raw Node.js scripts (React overhead), but negligible for a local desktop tool.

### 2. Configuration Management: System Config
**Decision:** Use `conf` (or similar compliant library).
**Rationale:**
- **Standard Compliance:** Adheres to OS standards (XDG on Linux, AppData on Windows).
- **Persistence:** Decouples user preferences from the project directory, allowing the app to be run from anywhere.
- **Simplicity:** `conf` provides a simple synchronous API, perfect for loading settings at startup.

### 3. Internationalization (i18n): i18next
**Decision:** Use `i18next` with `i18next-fs-backend` or bundled resources.
**Rationale:**
- **Standard:** The industry standard for JS/TS i18n.
- **React Integration:** `react-i18next` works seamlessly with Ink (since Ink renders React components).
- **Features:** robust pluralization, interpolation, and context support.

## Selected Stack
- **Runtime:** Node.js
- **Language:** TypeScript
- **UI:** React + Ink
- **State/Config:** `conf`
- **i18n:** `i18next` + `react-i18next`
- **Menu Component:** `ink-select-input` (standard for menus)

## Risks & Mitigations
- **Risk:** TUI resizing issues.
  - *Mitigation:* Use Ink's `<Box>` flexbox layout to handle variable terminal sizes dynamically.
- **Risk:** Performance with large lists (e.g., spell database).
  - *Mitigation:* Implement virtualization or pagination for long lists (deferred to Phase 2, but architecture should support it).
