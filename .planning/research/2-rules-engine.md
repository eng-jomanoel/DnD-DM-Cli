# Research: Phase 2 (Rules Engine)

## Objective
Implement a robust, searchable, and editable rules reference system for D&D 5.5e (SRD 5.2).

## Key Decisions

### 1. Data Source: SRD 5.2 (2024)
**Decision:** Use JSON data sourced from community-driven conversions of the SRD 5.2.
**Rationale:**
- **Accuracy:** Reflects the latest 5.5e changes (PHB 2024).
- **Format:** JSON is native to the project's TypeScript/Node.js stack.
- **Source:** `nick-aschenbach/dnd-data` or the 5e-bits 2024 datasets.

### 2. Local Storage & Edits (RULES-04)
**Decision:** Store rules in a `data/` directory as structured JSON files.
**Rationale:**
- **User Editability:** JSON files can be edited directly by the user using any text editor.
- **Simplicity:** No complex database setup required for a single-user CLI tool.
- **Portability:** The entire ruleset can be moved or backed up easily.

### 3. Search Engine: Fuzzy Search
**Decision:** Use `fuse.js` for in-memory fuzzy searching.
**Rationale:**
- **Performance:** For datasets of several hundred items (spells, monsters), in-memory search is instantaneous.
- **UX:** Allows for typos and partial matches, which is critical for a CLI rules reference.

### 4. Interface: TUI Lists & Modals
**Decision:** Use `ink-select-input` for category selection and a custom list view for browsing.
**Rationale:**
- **Consistency:** Matches the Phase 1 TUI style.
- **Depth:** Can use modals or dedicated "Detail" views for viewing full monster stats or spell descriptions.

## Selected Stack
- **Data Format:** JSON (structured for Spells, Monsters, Items).
- **Search Library:** `fuse.js`.
- **UI Components:** `ink`, `ink-select-input`, `ink-text-input` (for search queries).

## Risks & Mitigations
- **Risk:** SRD 5.2 data might be incomplete.
  - *Mitigation:* Allow user-defined JSON files to augment the core rules (RULES-04).
- **Risk:** Large datasets slowing down TUI rendering.
  - *Mitigation:* Implement pagination or "load on scroll" if the list exceeds 50-100 items.
