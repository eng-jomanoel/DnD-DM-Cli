# Plan: Phase 2 (Rules Engine)

**Objective:** Implement the Rules Reference system, enabling users to search and view SRD 5.2 (2024) spells, monsters, and items.

## Context
- **Phase:** 2 (Rules Engine)
- **Goal:** Ingest SRD 5.2 data and build a searchable TUI interface for it.
- **Requirements:**
  - RULES-01: Search/view Spells.
  - RULES-02: Search/view Monsters.
  - RULES-03: Search/view Items.
  - RULES-04: Edit rule data manually (local files).

## Key Files & Structure
- `data/srd/`: Directory for core SRD JSON files (bundled).
- `data/user/`: Directory for user-defined or edited JSON files.
- `src/services/rules.ts`: Service for loading, searching, and managing rule data.
- `src/ui/RulesBrowser.tsx`: Main view for browsing rules categories.
- `src/ui/RuleList.tsx`: Generic list view with search capabilities.
- `src/ui/RuleDetail.tsx`: Detail view for displaying full stats/descriptions.

## Implementation Steps

### 1. Data Setup (RULES-04)
- Create `data/srd` and `data/user` directories.
- Download or bundle a base set of SRD 5.2 JSON data (initially a small subset for testing: e.g., Fireball, Goblin).
- Implement the `RulesService` to:
  - Load all JSON files from `data/srd` and `data/user`.
  - Merge datasets (user data overrides or augments SRD data).
  - Use `fuse.js` to create search indexes for each category.

### 2. Rules Browser UI (RULES-01, 02, 03)
- Create `src/ui/RulesBrowser.tsx`.
  - Categories: Spells, Monsters, Items.
  - Navigation: Selection opens a `RuleList` for that category.
- Create `src/ui/RuleList.tsx`.
  - Use `ink-text-input` for the search query.
  - Filter the list in real-time as the user types.
  - Use `ink-select-input` to select an item.

### 3. Detail Views
- Create `src/ui/RuleDetail.tsx`.
  - Display the full JSON object in a readable, formatted way (e.g., bold headings for stats).
  - Add a "Back" option.

### 4. Integration
- Update `src/ui/App.tsx` to include the `RulesBrowser` view.
- Update `src/locales/en.json` and `src/locales/pt-br.json` with new keys for the rules browser.

## Verification Plan

### Manual Verification
1.  **Browse Rules:** Open "Rules Reference".
    - *Expected:* Categories (Spells, Monsters, Items) are visible.
2.  **Search Item:** Select "Monsters" and type "Gob".
    - *Expected:* "Goblin" appears in the filtered list.
3.  **View Detail:** Select "Goblin".
    - *Expected:* Full stats (HP, AC, speed) are displayed.
4.  **Edit Data:** Manually edit a JSON file in `data/user/` (e.g., change Goblin's HP to 999).
    - *Expected:* The app displays the updated value immediately or upon restart.
5.  **I18n Check:** Toggle language.
    - *Expected:* Browser headings and labels change, even if the SRD data remains in its original language (English by default).
