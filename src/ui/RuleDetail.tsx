import React from 'react';
import { Box, Text } from 'ink';
import SelectInput from 'ink-select-input';
import { useTranslation } from 'react-i18next';
import { RuleItem } from '../services/rules';

interface RuleDetailProps {
	item: RuleItem;
	category: string;
	onBack: () => void;
}

export const RuleDetail: React.FC<RuleDetailProps> = ({ item, category, onBack }) => {
	const { t } = useTranslation();

	const renderDetails = () => {
		if (category === 'monsters') {
			return (
				<Box flexDirection="column" marginTop={1}>
					<Text italic>{item.size} {item.type}</Text>
					<Text>AC: <Text color="blue">{item.ac}</Text> | HP: <Text color="red">{item.hp}</Text></Text>
					<Text>Speed: {item.speed}</Text>
					<Box marginTop={1}>
						<Text>STR:{item.str} DEX:{item.dex} CON:{item.con} INT:{item.int} WIS:{item.wis} CHA:{item.cha}</Text>
					</Box>
					{item.actions && (
						<Box flexDirection="column" marginTop={1}>
							<Text bold underline>Actions:</Text>
							{item.actions.map((action: any, i: number) => (
								<Box key={i} flexDirection="column" marginLeft={2}>
									<Text bold>{action.name}:</Text>
									<Text>{action.description}</Text>
								</Box>
							))}
						</Box>
					)}
				</Box>
			);
		}

		if (category === 'spells') {
			return (
				<Box flexDirection="column" marginTop={1}>
					<Text italic>Level {item.level} {item.school}</Text>
					<Text><Text bold>Casting Time:</Text> {item.castingTime}</Text>
					<Text><Text bold>Range:</Text> {item.range}</Text>
					<Text><Text bold>Components:</Text> {item.components}</Text>
					<Text><Text bold>Duration:</Text> {item.duration}</Text>
					<Box marginTop={1}>
						<Text>{item.description}</Text>
					</Box>
				</Box>
			);
		}

		return <Text>{JSON.stringify(item, null, 2)}</Text>;
	};

	return (
		<Box flexDirection="column">
			<Text bold color="cyan">{item.name}</Text>
			{renderDetails()}
			<Box marginTop={1}>
				<SelectInput items={[{ label: t('settings.back'), value: 'back' }]} onSelect={onBack} />
			</Box>
		</Box>
	);
};
