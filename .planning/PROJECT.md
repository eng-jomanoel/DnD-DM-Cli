# Project: DM-cli

## Context
A CLI/TUI application to assist Dungeon Masters in running D&D 5.5e games.
The tool aims to streamline combat tracking, campaign management, and rules reference without leaving the terminal.

## Goals
- **Core Value:** Provide a fast, keyboard-centric interface for DMing (TUI).
- **Target User:** DMs comfortable with CLI tools who want efficiency over graphical bloat.
- **Key Features:**
  - Rich TUI with windows/menus.
  - Combat Tracker (Initiative, HP, Conditions).
  - Campaign Management (NPCs, Notes, Locations).
  - Rules Reference (SRD 5.5e/5.2.1).
  - Localization (Toggle between PT-BR and EN).

## Constraints
- **Platform:** CLI / Terminal.
- **Data Source:** SRD 5.2.1 (referencing 5.5e rules).
- **Language:** TypeScript / Node.js (assumed from environment) or user preference (User didn't specify, defaulting to Node.js for CLI tools in this environment).
- **Storage:** Local JSON/Markdown files.

## Stakeholders
- DM (User)

## Key Decisions
| Decision | Rationale | Outcome |
|----------|-----------|---------|
| CLI/TUI Platform | Speed and efficiency for keyboard users. | Selected |
| SRD 5.5e Source | User requirement for latest rules. | Pending verification of SRD availability |
| Local Storage | Simplicity and portability. | Selected |
| i18n Support | User needs PT-BR/EN toggle. | Selected |

---
*Last updated: 2026-03-24*
