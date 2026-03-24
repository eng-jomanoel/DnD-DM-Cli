import React, { useState } from 'react';
import { Box, Text } from 'ink';
import SelectInput from 'ink-select-input';
import TextInput from 'ink-text-input';
import { useTranslation } from 'react-i18next';
import { rulesService, RuleItem } from '../services/rules';

interface RuleListProps {
	category: string;
	onSelect: (item: RuleItem) => void;
	onBack: () => void;
}

export const RuleList: React.FC<RuleListProps> = ({ category, onSelect, onBack }) => {
	const { t } = useTranslation();
	const [query, setQuery] = useState('');
	const items = rulesService.search(category, query);

	const selectItems = [
		...items.map(i => ({ label: i.name, value: i.id })),
		{ label: `--- ${t('settings.back')} ---`, value: 'back' }
	];

	return (
		<Box flexDirection="column">
			<Box>
				<Text bold color="magenta">Search: </Text>
				<TextInput value={query} onChange={setQuery} />
			</Box>
			<Box marginTop={1} flexDirection="column">
				<SelectInput
					items={selectItems}
					onSelect={(item) => {
						if (item.value === 'back') {
							onBack();
						} else {
							const fullItem = items.find(i => i.id === item.value);
							if (fullItem) onSelect(fullItem);
						}
					}}
				/>
			</Box>
		</Box>
	);
};
