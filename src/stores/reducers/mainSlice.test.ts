import { describe, expect, it } from 'vitest';
import { store } from '@/stores/store';
import mainSlice, {
	changeTopClassLiteralDomains,
	selectSentences,
} from './mainSlice';

describe('mainSlice', () => {
	it('starts with no sentences', () => {
		expect(mainSlice.reducer(undefined, { type: '@@init' })).toEqual({
			sentences: undefined,
		});
	});

	it('replaces the sentences', () => {
		const state = mainSlice.reducer(
			{ sentences: undefined },
			changeTopClassLiteralDomains(['a', 'b']),
		);
		expect(state.sentences).toEqual(['a', 'b']);
	});

	it('selects sentences from the root store', () => {
		store.dispatch(changeTopClassLiteralDomains(['x']));
		expect(selectSentences(store.getState())).toEqual(['x']);
	});

	it('resets the whole store on auth/logout', () => {
		store.dispatch(changeTopClassLiteralDomains(['x']));
		store.dispatch({ type: 'auth/logout' });
		expect(selectSentences(store.getState())).toBeUndefined();
	});
});
