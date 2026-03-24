# Roadmap: DM-cli

**5 Phases** | **15 Requirements** | Status: Planning

| # | Phase | Goal | Requirements | Success Criteria |
|---|-------|------|--------------|------------------|
| 1 | **Foundation & Core** | Establish the project structure, TUI shell, and i18n support. | CORE-01, CORE-02, CORE-03 | App launches with TUI, toggles language, saves config. |
| 2 | **Rules Engine** | Implement data loading and browsing for SRD content. | RULES-01, RULES-02, RULES-03, RULES-04 | User can browse/search spells and monsters in TUI. |
| 3 | **Combat Tracker** | Implement the core combat management loop. | CMBT-01, CMBT-02, CMBT-03 | Usable initiative tracker with HP/Condition state. |
| 4 | **Campaign Manager** | Add persistence for Campaign data (NPCs, Notes). | CMPG-01, CMPG-02, CMPG-03 | Ability to save/load campaign state and notes. |
| 5 | **Generators & Polish** | Add random generation tools and finalize v1. | RND-01, RND-02 | Generators working; smooth UX; bug fixes. |

### Phase Details

**Phase 1: Foundation & Core**
- Goal: Create the TUI shell, implement i18n, and basic configuration.
- Requirements: CORE-01, CORE-02, CORE-03
- Deliverables: Playable TUI app shell (no game data yet) with language toggle.

**Phase 2: Rules Engine**
- Goal: Ingest SRD data and provide browsing capabilities.
- Requirements: RULES-01, RULES-02, RULES-03, RULES-04
- Deliverables: Screen for searching and viewing Spells, Monsters, Items.

**Phase 3: Combat Tracker**
- Goal: Build the interactive combat view.
- Requirements: CMBT-01, CMBT-02, CMBT-03
- Deliverables: Screen for managing encounters (add monsters, roll init, track HP).

**Phase 4: Campaign Manager**
- Goal: Build the campaign data layer and UI.
- Requirements: CMPG-01, CMPG-02, CMPG-03
- Deliverables: CRUD for NPCs/Notes/Locations stored in local files.

**Phase 5: Generators & Polish**
- Goal: Add utility features and polish the experience.
- Requirements: RND-01, RND-02
- Deliverables: Random tables, final v1 release.
