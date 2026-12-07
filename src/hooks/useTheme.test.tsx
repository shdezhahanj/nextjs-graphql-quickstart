import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import useTheme from './useTheme';

describe('useTheme', () => {
	beforeEach(() => {
		localStorage.clear();
		document.documentElement.removeAttribute('data-theme');
	});
	afterEach(() => {
		localStorage.clear();
		document.documentElement.removeAttribute('data-theme');
	});

	it('defaults to an empty theme', () => {
		const { result } = renderHook(() => useTheme());
		expect(result.current.theme).toBe('');
	});

	it('restores the saved theme from localStorage', () => {
		localStorage.setItem('app-theme', 'dark');
		const { result } = renderHook(() => useTheme());
		expect(result.current.theme).toBe('dark');
		expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
	});

	it('falls back to the current data-theme attribute', () => {
		document.documentElement.setAttribute('data-theme', 'light');
		const { result } = renderHook(() => useTheme());
		expect(result.current.theme).toBe('light');
	});

	it('changeTheme updates state, attribute and storage', () => {
		const { result } = renderHook(() => useTheme());
		act(() => result.current.changeTheme('dark'));
		expect(result.current.theme).toBe('dark');
		expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
		expect(localStorage.getItem('app-theme')).toBe('dark');
	});

	it('changeTheme with an empty value clears storage', () => {
		localStorage.setItem('app-theme', 'dark');
		const { result } = renderHook(() => useTheme());
		act(() => result.current.changeTheme(''));
		expect(localStorage.getItem('app-theme')).toBeNull();
	});

	it('reacts to external data-theme changes', async () => {
		const { result } = renderHook(() => useTheme());
		await act(async () => {
			document.documentElement.setAttribute('data-theme', 'dark');
			await Promise.resolve();
		});
		expect(result.current.theme).toBe('dark');
	});
});
