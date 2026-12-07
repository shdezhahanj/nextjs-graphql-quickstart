import { describe, expect, it } from 'vitest';
import { store } from '@/stores/store';
import themeSlice, { selectTheme, setTheme } from './themeSlice';

describe('themeSlice', () => {
	it('starts with no explicit theme', () => {
		expect(themeSlice.reducer(undefined, { type: '@@init' })).toEqual({
			theme: '',
		});
	});

	it('stores the chosen theme', () => {
		const state = themeSlice.reducer({ theme: '' }, setTheme('dark'));
		expect(state.theme).toBe('dark');
	});

	it('selects the theme from the root store', () => {
		store.dispatch(setTheme('dark'));
		expect(selectTheme(store.getState())).toBe('dark');
		store.dispatch(setTheme(''));
		expect(selectTheme(store.getState())).toBe('');
	});
});
