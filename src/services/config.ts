import Conf from 'conf';

interface Schema {
	language: 'en' | 'pt-br';
}

class ConfigService {
	private store: Conf<Schema>;

	constructor() {
		this.store = new Conf<Schema>({
			projectName: 'dm-cli',
			schema: {
				language: {
					type: 'string',
					enum: ['en', 'pt-br'],
					default: 'en'
				}
			}
		});
	}

	get language(): 'en' | 'pt-br' {
		return this.store.get('language');
	}

	set language(lang: 'en' | 'pt-br') {
		this.store.set('language', lang);
	}
}

export const configService = new ConfigService();
