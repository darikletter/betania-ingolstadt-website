import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { Icon } from '../icon';

vi.mock('../layout/layout-context', () => ({
  useLayout: () => ({ theme: { color: 'orange' } }),
}));

describe('Icon', () => {
  it('renders a bundled icon right away', () => {
    const { container } = render(<Icon data={{ name: 'BiChurch' }} />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('loads a Boxicons icon that is not bundled on demand', async () => {
    const { container, findByTestId } = render(
      <div data-testid="wrapper">
        <Icon data={{ name: 'BiAlarm' }} />
      </div>,
    );
    expect(container.querySelector('svg')).toBeNull();
    const wrapper = await findByTestId('wrapper');
    await vi.waitFor(() =>
      expect(wrapper.querySelector('svg')).toBeInTheDocument(),
    );
  });

  it('renders nothing for an unknown icon name', () => {
    const { container } = render(<Icon data={{ name: 'NotAnIcon' }} />);
    expect(container.querySelector('svg')).toBeNull();
  });

  it('hides decorative icons from screen readers', () => {
    const { container } = render(<Icon data={{ name: 'BiMap' }} />);
    expect(container.querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });
});
