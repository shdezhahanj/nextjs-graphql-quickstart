import type { AvailableIcons } from '@/components';

export interface IFeature {
	id: number;
	icon: AvailableIcons;
	title: string;
}

export interface ISentence {
	id: string;
	quote?: string | null;
	author?: string | null;
}
