import React, { useState } from 'react';
import { Box, Text, useApp } from 'ink';
import { useTranslation } from 'react-i18next';
import { MainMenu } from './MainMenu';
import { RulesBrowser } from './RulesBrowser';
import { CombatTracker } from './CombatTracker';
import SelectInput from 'ink-select-input';
import { configService } from '../services/config';
import '../services/i18n'; // Ensure i18n is initialized

export const App: React.FC = () => {
	const { t, i18n } = useTranslation();
	const { exit } = useApp();
	const [view, setView] = useState<string>('menu');

	const handleMenuSelect = (value: string) => {
		if (value === 'exit') {
			exit();
		} else {
			setView(value);
		}
	};

	const toggleLanguage = () => {
		const newLang = i18n.language === 'en' ? 'pt-br' : 'en';
		i18n.changeLanguage(newLang);
		configService.language = newLang;
	};

	const renderView = () => {
		switch (view) {
			case 'menu':
				return <MainMenu onSelect={handleMenuSelect} />;
			case 'rules':
				return <RulesBrowser onBack={() => setView('menu')} />;
			case 'combat':
				return <CombatTracker onBack={() => setView('menu')} />;
			case 'settings':
				return (
					<Box flexDirection="column" margin={1}>
						<Text bold color="blue">{t('settings.title')}</Text>
						<Box marginTop={1}>
							<SelectInput
								items={[
									{ label: t('settings.language'), value: 'toggle_lang' },
									{ label: t('settings.back'), value: 'back' }
								]}
								onSelect={(item) => {
									if (item.value === 'toggle_lang') toggleLanguage();
									if (item.value === 'back') setView('menu');
								}}
							/>
						</Box>
					</Box>
				);
			default:
				return (
					<Box flexDirection="column" margin={1}>
						<Text>View: {view}</Text>
						<Text color="yellow">Not implemented yet.</Text>
						<SelectInput
							items={[{ label: t('settings.back'), value: 'back' }]}
							onSelect={() => setView('menu')}
						/>
					</Box>
				);
		}
	};

	return (
		<Box flexDirection="column" minHeight={10}>
			{renderView()}
		</Box>
	);
};
