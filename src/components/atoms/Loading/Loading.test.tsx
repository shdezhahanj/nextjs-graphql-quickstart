import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Loading } from './Loading';

describe('Loading', () => {
	it('renders five animated balls', () => {
		const { container } = render(<Loading />);
		expect(container.querySelectorAll('.ball')).toHaveLength(5);
		expect(container.querySelector('.loading-balls')).toBeInTheDocument();
	});
});
