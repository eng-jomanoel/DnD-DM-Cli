# Plan: Phase 3 (Combat Tracker)

**Objective:** Build an interactive Combat Tracker for managing initiative, health, and conditions during D&D 5.5e sessions.

## Context
- **Phase:** 3 (Combat Tracker)
- **Goal:** Enable DMs to add combatants (PCs/NPCs), track turns by initiative, and manage HP.
- **Requirements:**
  - CMBT-01: Roll/Set initiative.
  - CMBT-02: Track HP and conditions.
  - CMBT-03: Add/remove combatants dynamically.

## Key Files & Structure
- `src/services/combat.ts`: State management for the active encounter.
- `src/ui/CombatTracker.tsx`: Main view for combat management.
- `src/ui/AddCombatant.tsx`: UI for adding PCs or NPCs (integrates with `RulesService`).
- `src/ui/CombatantList.tsx`: Initiative-sorted list of participants.
- `src/ui/CombatantRow.tsx`: Single entry with HP/Condition controls.

## Implementation Steps

### 1. Combat Service & State
- Create `src/services/combat.ts`.
- Define `Combatant` and `Encounter` interfaces.
- Implement methods: `addCombatant`, `removeCombatant`, `updateHP`, `setInitiative`, `nextTurn`, `prevTurn`.
- (Optional) Implement basic dice roller for NPC initiative (`1d20 + dex_mod`).

### 2. UI: Add Combatants (CMBT-03)
- Create `src/ui/AddCombatant.tsx`.
- Support two modes:
  - **Quick Add:** Name and Max HP (for PCs).
  - **From Rules:** Integrate with `RulesService` to pick a monster and import its base HP and Dex for initiative.
- Add "Add Combatant" button to the main `CombatTracker` view.

### 3. UI: Initiative & Turn Management (CMBT-01)
- Create `src/ui/CombatantList.tsx`.
- Sort combatants by `initiative` (desc).
- Highlight the combatant whose `turnIndex` is active.
- Handle "Roll All" (NPCs) and manual entry for PCs.

### 4. UI: HP & Condition Tracking (CMBT-02)
- Implement HP management:
  - Input damage/healing as simple numbers.
  - Display HP bars or colors (Green/Yellow/Red).
- Implement basic condition toggle (e.g., Select from a list like Prone, Stunned, Charmed).

### 5. Integration
- Update `src/ui/App.tsx` to include the `CombatTracker` view.
- Localize all combat-related strings in `en.json` and `pt-br.json`.

## Verification Plan

### Manual Verification
1.  **Add Combatants:**
    - Add a PC ("Grog", 100 HP).
    - Add an NPC from Rules ("Goblin", pre-filled 7 HP).
    - *Expected:* Both appear in the list.
2.  **Set Initiative:**
    - Set Grog to 15, Goblin to 12.
    - *Expected:* Grog is first, Goblin is second.
3.  **Manage Turns:**
    - Press "Next Turn".
    - *Expected:* Turn moves from Grog to Goblin.
4.  **Track HP:**
    - Apply 5 damage to Goblin.
    - *Expected:* Goblin HP drops to 2.
5.  **Remove Combatant:**
    - Remove Goblin.
    - *Expected:* Goblin disappears from the list.
