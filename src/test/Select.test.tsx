import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { Select } from '../components/Select';

const options = [
  { value: 'br', label: 'Brasil' },
  { value: 'us', label: 'Estados Unidos' },
  { value: 'pt', label: 'Portugal' },
];

describe('Select', () => {
  it('renderiza as opções', () => {
    render(<Select options={options} />);
    expect(screen.getByRole('option', { name: 'Brasil' })).toBeVisible();
    expect(screen.getByRole('option', { name: 'Estados Unidos' })).toBeVisible();
    expect(screen.getByRole('option', { name: 'Portugal' })).toBeVisible();
  });

  it('exibe o placeholder quando fornecido', () => {
    render(<Select options={options} placeholder="Selecione um país" />);
    expect(screen.getByRole('option', { name: 'Selecione um país' })).toBeDisabled();
  });

  it('exibe mensagem de erro', () => {
    render(<Select options={options} error="Campo obrigatório" />);
    expect(screen.getByText('Campo obrigatório')).toBeVisible();
    expect(screen.getByRole('alert')).toHaveTextContent('Campo obrigatório');
  });

  it('chama onChange ao selecionar', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    render(<Select options={options} onChange={onChange} />);
    await user.selectOptions(screen.getByRole('combobox'), 'pt');

    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('aplica o tamanho correto', () => {
    const { container } = render(<Select options={options} size="lg" />);
    const select = container.querySelector('select')!;
    expect(select.className).toContain('text-lg');
  });

  it('aplica classe de erro na borda', () => {
    const { container } = render(<Select options={options} error="Erro" />);
    const select = container.querySelector('select')!;
    expect(select.className).toContain('border-red-500');
  });
});
