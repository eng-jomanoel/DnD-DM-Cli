# Plan: Phase 1 (Foundation & Core)

**Objective:** Establish the project foundation, configure the development environment, and build the initial TUI shell with internationalization and persistent configuration.

## Context
- **Phase:** 1 (Foundation & Core)
- **Goal:** Create a runnable CLI application that displays a menu, allows language toggling, and saves preferences.
- **Requirements:**
  - CORE-01: Menu navigation (TUI).
  - CORE-02: Language toggle (i18n).
  - CORE-03: Persistent configuration.

## Key Files & Structure
- `package.json`: Dependencies (ink, react, i18next, conf).
- `tsconfig.json`: TypeScript + React JSX configuration.
- `src/index.tsx`: Entry point.
- `src/services/config.ts`: Configuration service (CORE-03).
- `src/services/i18n.ts`: Internationalization setup (CORE-02).
- `src/ui/App.tsx`: Main application container.
- `src/ui/MainMenu.tsx`: Main navigation menu (CORE-01).
- `src/locales/en.json`, `src/locales/pt-br.json`: Language resources.

## Implementation Steps

### 1. Project Initialization
- Initialize `package.json`.
- Install core dependencies: `ink`, `react`, `react-dom`, `conf`, `i18next`, `react-i18next`, `ink-select-input`, `chalk`.
- Install dev dependencies: `typescript`, `@types/node`, `@types/react`, `@types/ink`, `ts-node`.
- Create `tsconfig.json` with `jsx: "react-jsx"` and `moduleResolution: "node"`.
- Create directory structure: `mkdir -p src/ui src/services src/locales`.

### 2. Configuration Service (CORE-03)
- Create `src/services/config.ts`.
- Implement a `ConfigService` class using `conf`.
- Define schema: `{ language: 'en' | 'pt-br' }`.
- Export a singleton instance.

### 3. Internationalization (CORE-02)
- Create `src/locales/en.json` and `src/locales/pt-br.json`.
  - Keys: `menu.title`, `menu.combat`, `menu.campaign`, `menu.settings`, `settings.language`.
- Create `src/services/i18n.ts`.
- Initialize `i18next` with `react-i18next`.
- Load the user's preferred language from `ConfigService`.

### 4. TUI Components (CORE-01)
- Create `src/ui/MainMenu.tsx`.
  - Use `ink-select-input` for navigation.
  - Options: Combat Tracker, Campaign Manager, Rules Reference, Settings, Exit.
- Create `src/ui/App.tsx`.
  - Render title (ASCII art or big text).
  - Render `MainMenu`.
  - Handle "Settings" -> Language Toggle logic (update state + save to config).

### 5. Entry Point & Wiring
- Create `src/index.tsx`.
- Render `<App />` using `ink.render`.
- Add `"start": "ts-node src/index.tsx"` to `package.json`.

## Verification Plan

### Manual Verification
1.  **Run the App:** `npm start`.
    - *Expected:* App launches, shows title and menu.
2.  **Navigate Menu:** Use arrow keys and Enter.
    - *Expected:* Selection highlights change.
3.  **Toggle Language:** Navigate to "Settings" -> "Language".
    - *Expected:* UI text changes from English to Portuguese immediately.
4.  **Check Persistence:** Exit app (Ctrl+C) and restart.
    - *Expected:* App starts in the last selected language (Portuguese).
5.  **Check Config File:** Inspect system config location.
    - *Expected:* JSON file exists with `{"language": "pt-br"}`.
