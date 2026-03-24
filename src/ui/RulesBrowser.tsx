import React, { useState } from 'react';
import { Box, Text } from 'ink';
import SelectInput from 'ink-select-input';
import { useTranslation } from 'react-i18next';
import { RuleList } from './RuleList';
import { RuleDetail } from './RuleDetail';
import { RuleItem } from '../services/rules';

interface RulesBrowserProps {
	onBack: () => void;
}

export const RulesBrowser: React.FC<RulesBrowserProps> = ({ onBack }) => {
	const { t } = useTranslation();
	const [step, setStep] = useState<'category' | 'list' | 'detail'>('category');
	const [category, setCategory] = useState<string>('');
	const [selectedItem, setSelectedItem] = useState<RuleItem | null>(null);

	const categories = [
		{ label: t('menu.spells'), value: 'spells' },
		{ label: t('menu.monsters'), value: 'monsters' },
		{ label: t('menu.items'), value: 'items' },
		{ label: t('settings.back'), value: 'back' }
	];

	if (step === 'category') {
		return (
			<Box flexDirection="column">
				<Text bold color="yellow">{t('menu.rules')}</Text>
				<Box marginTop={1}>
					<SelectInput
						items={categories}
						onSelect={(item) => {
							if (item.value === 'back') {
								onBack();
							} else {
								setCategory(item.value);
								setStep('list');
							}
						}}
					/>
				</Box>
			</Box>
		);
	}

	if (step === 'list') {
		return (
			<RuleList
				category={category}
				onBack={() => setStep('category')}
				onSelect={(item) => {
					setSelectedItem(item);
					setStep('detail');
				}}
			/>
		);
	}

	if (step === 'detail' && selectedItem) {
		return (
			<RuleDetail
				item={selectedItem}
				category={category}
				onBack={() => setStep('list')}
			/>
		);
	}

	return null;
};
