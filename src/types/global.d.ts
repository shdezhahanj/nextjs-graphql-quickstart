import type { AvailableIcons } from '@/components';

export interface IFeature {
	id: number;
	icon: AvailableIcons;
	title: string;
}

/** A home-page capability card. `key` points at `HomePage.capabilities.<key>` in messages. */
export interface ICapability {
	id: number;
	icon: AvailableIcons;
	key: string;
}

export interface ISentence {
	id: string;
	quote?: string | null;
	author?: string | null;
}
