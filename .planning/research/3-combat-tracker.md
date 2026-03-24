# Research: Phase 3 (Combat Tracker)

## Objective
Design an efficient, keyboard-driven combat tracker for D&D 5.5e that integrates with the existing Rules Engine.

## Key Concepts

### 1. Combat State Management
**Entity: Combatant**
- `id`: Unique identifier.
- `name`: Display name.
- `type`: 'pc' or 'npc'.
- `initiative`: Number (nullable before rolling).
- `hp`: { current, max }.
- `conditions`: Array of strings (e.g., 'Prone', 'Stunned').
- `monsterRef`: Optional ID pointing to `RulesService` (if NPC).

**Entity: Encounter**
- `combatants`: List of combatants.
- `turnIndex`: Currently active turn.
- `round`: Current round number.

### 2. User Interface (TUI)
**View: CombatTracker**
- **List Pane:** Displays all combatants sorted by initiative. Highlights the current turn.
- **Action Bar:** Context-sensitive commands (Next Turn, Add Creature, Roll Initiative, Apply Damage).
- **Status Overlay:** Displays details of the selected/active combatant.

### 3. Interaction Design
- **Adding Combatants:**
  - Manual input for PCs (Name, HP).
  - Search from `RulesService` for NPCs (Pre-fills HP/AC from monsters.json).
- **Initiative:**
  - Mass roll for NPCs (using Dex mod from stats).
  - Manual input for PCs.
- **Health Management:**
  - Simple numeric input for damage (-) or healing (+).

### 4. Technical Stack
- **State:** React `useState`/`useReducer` within the `App` or a dedicated `CombatContext`.
- **Sorting:** Standard JS array sorting by `initiative` desc, with DEX tie-breakers (optional but recommended for 5.5e).

## Risks & Mitigations
- **Risk:** Complex UI layouts in terminal (narrow screens).
  - *Mitigation:* Use a column-based layout with `ink` `<Box>` and hide non-essential info if screen is too small.
- **Risk:** Data loss if app crashes during combat.
  - *Mitigation:* Persist active encounter state to `conf` frequently (or at least round changes).
