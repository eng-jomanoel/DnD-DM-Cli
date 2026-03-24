import React, { useState, useReducer } from 'react';
import { Box, Text } from 'ink';
import SelectInput from 'ink-select-input';
import TextInput from 'ink-text-input';
import { useTranslation } from 'react-i18next';
import { combatService, Combatant, Encounter } from '../services/combat';
import { AddCombatant } from './AddCombatant';

interface CombatTrackerProps {
	onBack: () => void;
}

export const CombatTracker: React.FC<CombatTrackerProps> = ({ onBack }) => {
	const { t } = useTranslation();
	const [, forceUpdate] = useReducer((x) => x + 1, 0);
	const [view, setView] = useState<'list' | 'add' | 'edit'>('list');
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const [editMode, setEditMode] = useState<'hp' | 'init' | 'cond' | null>(null);
	const [inputVal, setInputVal] = useState('');

	const state = combatService.state;
	const selectedC = state.combatants.find(c => c.id === selectedId);

	const handleAction = (val: string) => {
		if (val === 'next') combatService.nextTurn();
		if (val === 'prev') combatService.prevTurn();
		if (val === 'add') setView('add');
		if (val === 'back') onBack();
		forceUpdate();
	};

	const handleEdit = (type: 'hp' | 'init' | 'cond') => {
		setEditMode(type);
		setInputVal('');
	};

	const submitEdit = () => {
		if (!selectedId) return;
		if (editMode === 'hp') combatService.updateHP(selectedId, parseInt(inputVal) || 0);
		if (editMode === 'init') combatService.setInitiative(selectedId, parseInt(inputVal) || 0);
		if (editMode === 'cond') combatService.toggleCondition(selectedId, inputVal);
		setEditMode(null);
		forceUpdate();
	};

	if (view === 'add') {
		return <AddCombatant onBack={() => { setView('list'); forceUpdate(); }} />;
	}

	return (
		<Box flexDirection="column">
			<Box justifyContent="space-between" paddingX={1} borderStyle="single">
				<Text bold color="cyan">{t('menu.combat')} - Round {state.round}</Text>
				<Text>Participants: {state.combatants.length}</Text>
			</Box>

			<Box flexDirection="row" marginTop={1}>
				{/* List Pane */}
				<Box flexDirection="column" width="50%" paddingRight={2}>
					<Text underline>{t('combat.list_title')}</Text>
					{state.combatants.map((c, i) => (
						<Box key={c.id}>
							<Text color={i === state.turnIndex ? 'green' : undefined} bold={i === state.turnIndex}>
								{i === state.turnIndex ? '❯ ' : '  '}
								[{c.initiative ?? '?'}] {c.name} ({c.hp.current}/{c.hp.max})
							</Text>
						</Box>
					))}
					{state.combatants.length === 0 && <Text dimColor>No participants</Text>}
				</Box>

				{/* Selection Pane */}
				<Box flexDirection="column" width="50%" borderStyle="round" paddingX={1}>
					<Text bold>Actions</Text>
					<SelectInput
						items={[
							{ label: t('combat.next'), value: 'next' },
							{ label: t('combat.prev'), value: 'prev' },
							{ label: t('combat.add'), value: 'add' },
							{ label: t('combat.select'), value: 'select' },
							{ label: t('settings.back'), value: 'back' }
						]}
						onSelect={(item) => {
							if (item.value === 'select') setView('edit');
							else handleAction(item.value);
						}}
					/>
				</Box>
			</Box>

			{view === 'edit' && (
				<Box flexDirection="column" marginTop={1} borderStyle="double" borderColor="yellow">
					<Text bold>Select Participant to Edit:</Text>
					<SelectInput
						items={[
							...state.combatants.map(c => ({ label: c.name, value: c.id })),
							{ label: t('settings.back'), value: 'back' }
						]}
						onSelect={(item) => {
							if (item.value === 'back') setView('list');
							else {
								setSelectedId(item.value);
								setView('list'); // return to list but with selection
							}
						}}
					/>
				</Box>
			)}

			{selectedId && selectedC && view === 'list' && (
				<Box flexDirection="column" marginTop={1} borderStyle="single" borderColor="blue">
					<Text bold color="blue">Editing: {selectedC.name}</Text>
					<Text>Conditions: {selectedC.conditions.join(', ') || 'None'}</Text>
					{editMode ? (
						<Box>
							<Text>{editMode.toUpperCase()}: </Text>
							<TextInput value={inputVal} onChange={setInputVal} onSubmit={submitEdit} />
						</Box>
					) : (
						<SelectInput
							items={[
								{ label: t('combat.edit_hp'), value: 'hp' },
								{ label: t('combat.edit_init'), value: 'init' },
								{ label: t('combat.edit_cond'), value: 'cond' },
								{ label: t('combat.remove'), value: 'remove' },
								{ label: t('settings.back'), value: 'back' }
							]}
							onSelect={(item) => {
								if (item.value === 'back') setSelectedId(null);
								else if (item.value === 'remove') {
									combatService.removeCombatant(selectedId);
									setSelectedId(null);
									forceUpdate();
								} else handleEdit(item.value as any);
							}}
						/>
					)}
				</Box>
			)}
		</Box>
	);
};
