import React from 'react';
import { Box, Text } from 'ink';
import SelectInput from 'ink-select-input';
import { useTranslation } from 'react-i18next';

interface MainMenuProps {
	onSelect: (value: string) => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({ onSelect }) => {
	const { t } = useTranslation();

	const items = [
		{ label: t('menu.combat'), value: 'combat' },
		{ label: t('menu.campaign'), value: 'campaign' },
		{ label: t('menu.rules'), value: 'rules' },
		{ label: t('menu.settings'), value: 'settings' },
		{ label: t('menu.exit'), value: 'exit' },
	];

	return (
		<Box flexDirection="column" margin={1}>
			<Text bold color="green">{t('menu.title')}</Text>
			<Box marginTop={1}>
				<SelectInput items={items} onSelect={(item) => onSelect(item.value)} />
			</Box>
		</Box>
	);
};
