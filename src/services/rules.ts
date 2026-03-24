import fs from 'fs';
import path from 'path';
import Fuse from 'fuse.js';

export interface RuleItem {
	id: string;
	name: string;
	[key: string]: any;
}

export class RulesService {
	private items: Record<string, RuleItem[]> = {
		spells: [],
		monsters: [],
		items: []
	};

	private indexes: Record<string, Fuse<RuleItem>> = {};

	constructor() {
		this.loadAll();
	}

	private loadAll() {
		const srdDir = path.resolve('data/srd');
		const userDir = path.resolve('data/user');

		['spells', 'monsters', 'items'].forEach(category => {
			let categoryData: RuleItem[] = [];

			// Load SRD data
			const srdPath = path.join(srdDir, `${category}.json`);
			if (fs.existsSync(srdPath)) {
				categoryData = JSON.parse(fs.readFileSync(srdPath, 'utf-8'));
			}

			// Load User data (and merge/override)
			const userPath = path.join(userDir, `${category}.json`);
			if (fs.existsSync(userPath)) {
				const userData: RuleItem[] = JSON.parse(fs.readFileSync(userPath, 'utf-8'));
				userData.forEach(userItem => {
					const index = categoryData.findIndex(i => i.id === userItem.id);
					if (index !== -1) {
						categoryData[index] = userItem;
					} else {
						categoryData.push(userItem);
					}
				});
			}

			this.items[category] = categoryData;
			this.indexes[category] = new Fuse(categoryData, {
				keys: ['name'],
				threshold: 0.3
			});
		});
	}

	search(category: string, query: string): RuleItem[] {
		if (!query) return this.items[category] || [];
		const index = this.indexes[category];
		if (!index) return [];
		return index.search(query).map(result => result.item);
	}

	getById(category: string, id: string): RuleItem | undefined {
		return this.items[category]?.find(i => i.id === id);
	}

  // Allow forcing a reload (useful if user edits files)
  reload() {
    this.loadAll();
  }
}

export const rulesService = new RulesService();
