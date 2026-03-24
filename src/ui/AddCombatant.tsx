import React, { useState } from 'react';
import { Box, Text } from 'ink';
import TextInput from 'ink-text-input';
import SelectInput from 'ink-select-input';
import { useTranslation } from 'react-i18next';
import { combatService } from '../services/combat';
import { rulesService, RuleItem } from '../services/rules';

interface AddCombatantProps {
	onBack: () => void;
}

export const AddCombatant: React.FC<AddCombatantProps> = ({ onBack }) => {
	const { t } = useTranslation();
	const [mode, setMode] = useState<'type' | 'manual' | 'rules'>('type');
	const [name, setName] = useState('');
	const [hp, setHp] = useState('');
	const [ac, setAc] = useState('');
	const [init, setInit] = useState('');
	const [searchQuery, setSearchQuery] = useState('');

	const handleManualAdd = () => {
		combatService.addCombatant({
			name,
			type: 'pc',
			hp: { current: parseInt(hp) || 1, max: parseInt(hp) || 1 },
			ac: parseInt(ac) || 10,
			initiative: parseInt(init) || 0
		});
		onBack();
	};

	const handleRulesAdd = (item: RuleItem) => {
		combatService.addCombatant({
			name: item.name,
			type: 'npc',
			hp: { current: item.hp, max: item.hp },
			ac: item.ac,
			initiative: null
		});
		onBack();
	};

	if (mode === 'type') {
		return (
			<Box flexDirection="column">
				<Text bold color="yellow">{t('combat.add_title')}</Text>
				<Box marginTop={1}>
					<SelectInput
						items={[
							{ label: t('combat.add_manual'), value: 'manual' },
							{ label: t('combat.add_rules'), value: 'rules' },
							{ label: t('settings.back'), value: 'back' }
						]}
						onSelect={(item) => {
							if (item.value === 'back') onBack();
							else setMode(item.value as any);
						}}
					/>
				</Box>
			</Box>
		);
	}

	if (mode === 'manual') {
		return (
			<Box flexDirection="column">
				<Text bold>{t('combat.add_manual_title')}</Text>
				<Box><Text>Name: </Text><TextInput value={name} onChange={setName} /></Box>
				<Box><Text>Max HP: </Text><TextInput value={hp} onChange={setHp} /></Box>
				<Box><Text>AC: </Text><TextInput value={ac} onChange={setAc} /></Box>
				<Box><Text>Initiative: </Text><TextInput value={init} onChange={setInit} /></Box>
				<Box marginTop={1}>
					<SelectInput
						items={[
							{ label: t('combat.confirm'), value: 'add' },
							{ label: t('settings.back'), value: 'back' }
						]}
						onSelect={(item) => {
							if (item.value === 'add') handleManualAdd();
							else setMode('type');
						}}
					/>
				</Box>
			</Box>
		);
	}

	if (mode === 'rules') {
		const results = rulesService.search('monsters', searchQuery);
		return (
			<Box flexDirection="column">
				<Box><Text bold>{t('combat.search_monster')}: </Text><TextInput value={searchQuery} onChange={setSearchQuery} /></Box>
				<Box marginTop={1}>
					<SelectInput
						items={[
							...results.map(r => ({ label: r.name, value: r.id })),
							{ label: t('settings.back'), value: 'back' }
						]}
						onSelect={(item) => {
							if (item.value === 'back') setMode('type');
							else {
								const monster = results.find(r => r.id === item.value);
								if (monster) handleRulesAdd(monster);
							}
						}}
					/>
				</Box>
			</Box>
		);
	}

	return null;
};
