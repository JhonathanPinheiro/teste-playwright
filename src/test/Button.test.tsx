import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { Button } from '../components/Button';

describe('Button', () => {
  it('renderiza o texto children', () => {
    render(<Button>Salvar</Button>);
    expect(screen.getByRole('button', { name: 'Salvar' })).toBeVisible();
  });

  it('aplica a variante correta de classes', () => {
    const { container } = render(<Button variant="danger">Excluir</Button>);
    const button = container.firstChild as HTMLElement;
    expect(button.className).toContain('bg-red-600');
  });

  it('aplica o tamanho correto', () => {
    const { container } = render(<Button size="sm">Pequeno</Button>);
    const button = container.firstChild as HTMLElement;
    expect(button.className).toContain('text-sm');
  });

  it('mostra spinner quando isLoading', () => {
    render(<Button isLoading>Carregando</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
    expect(document.querySelector('.animate-spin')).toBeInTheDocument();
  });

  it('fica disabled quando disabled é true', () => {
    render(<Button disabled>Bloqueado</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('fica disabled quando isLoading é true', () => {
    render(<Button isLoading>Enviando</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('chama onClick ao clicar', async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(<Button onClick={onClick}>Clique</Button>);
    await user.click(screen.getByRole('button'));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('não chama onClick quando disabled', async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(<Button onClick={onClick} disabled>Clique</Button>);
    await user.click(screen.getByRole('button'));

    expect(onClick).not.toHaveBeenCalled();
  });

  it('mescla className personalizada', () => {
    const { container } = render(<Button className="ml-auto">Custom</Button>);
    const button = container.firstChild as HTMLElement;
    expect(button.className).toContain('ml-auto');
  });
});
