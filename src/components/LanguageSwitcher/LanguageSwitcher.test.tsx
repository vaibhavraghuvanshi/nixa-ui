import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageSwitcher } from './LanguageSwitcher';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
];

describe('LanguageSwitcher', () => {
  it('renders dropdown variant', () => {
    render(<LanguageSwitcher languages={languages} defaultValue="en" />);
    expect(screen.getByRole('combobox', { name: /select language/i })).toHaveValue('en');
  });

  it('calls onChange when dropdown selection changes', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    render(<LanguageSwitcher languages={languages} defaultValue="en" onChange={onChange} />);
    await user.selectOptions(screen.getByRole('combobox'), 'es');

    expect(onChange).toHaveBeenCalledWith('es');
  });

  it('renders button group variant', () => {
    render(<LanguageSwitcher languages={languages} variant="buttons" defaultValue="en" />);
    expect(screen.getByRole('group', { name: /select language/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('calls onChange when button is clicked', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    render(
      <LanguageSwitcher
        languages={languages}
        variant="buttons"
        defaultValue="en"
        onChange={onChange}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Español' }));

    expect(onChange).toHaveBeenCalledWith('es');
  });
});
