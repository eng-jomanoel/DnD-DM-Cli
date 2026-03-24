export interface Combatant {
	id: string;
	name: string;
	type: 'pc' | 'npc';
	initiative: number | null;
	hp: {
		current: number;
		max: number;
	};
	ac: number;
	conditions: string[];
}

export interface Encounter {
	combatants: Combatant[];
	turnIndex: number;
	round: number;
}

class CombatService {
	private encounter: Encounter = {
		combatants: [],
		turnIndex: 0,
		round: 1
	};

	get state(): Encounter {
		return { ...this.encounter };
	}

	addCombatant(c: Omit<Combatant, 'id' | 'conditions' | 'initiative'> & { initiative?: number | null }) {
		const newCombatant: Combatant = {
			...c,
			id: Math.random().toString(36).substr(2, 9),
			initiative: c.initiative ?? null,
			conditions: []
		};
		this.encounter.combatants.push(newCombatant);
		this.sortCombatants();
	}

	removeCombatant(id: string) {
		this.encounter.combatants = this.encounter.combatants.filter(c => c.id !== id);
		if (this.encounter.turnIndex >= this.encounter.combatants.length) {
			this.encounter.turnIndex = 0;
		}
	}

	updateHP(id: string, amount: number) {
		const c = this.encounter.combatants.find(comp => comp.id === id);
		if (c) {
			c.hp.current = Math.min(Math.max(0, c.hp.current + amount), c.hp.max);
		}
	}

	setInitiative(id: string, val: number) {
		const c = this.encounter.combatants.find(comp => comp.id === id);
		if (c) {
			c.initiative = val;
			this.sortCombatants();
		}
	}

	toggleCondition(id: string, condition: string) {
		const c = this.encounter.combatants.find(comp => comp.id === id);
		if (c) {
			if (c.conditions.includes(condition)) {
				c.conditions = c.conditions.filter(con => con !== condition);
			} else {
				c.conditions.push(condition);
			}
		}
	}

	nextTurn() {
		if (this.encounter.combatants.length === 0) return;
		this.encounter.turnIndex++;
		if (this.encounter.turnIndex >= this.encounter.combatants.length) {
			this.encounter.turnIndex = 0;
			this.encounter.round++;
		}
	}

	prevTurn() {
		if (this.encounter.combatants.length === 0) return;
		this.encounter.turnIndex--;
		if (this.encounter.turnIndex < 0) {
			if (this.encounter.round > 1) {
				this.encounter.round--;
				this.encounter.turnIndex = this.encounter.combatants.length - 1;
			} else {
				this.encounter.turnIndex = 0;
			}
		}
	}

	private sortCombatants() {
		this.encounter.combatants.sort((a, b) => {
			const initA = a.initiative ?? -999;
			const initB = b.initiative ?? -999;
			return initB - initA;
		});
	}

  reset() {
    this.encounter = {
      combatants: [],
      turnIndex: 0,
      round: 1
    };
  }
}

export const combatService = new CombatService();
