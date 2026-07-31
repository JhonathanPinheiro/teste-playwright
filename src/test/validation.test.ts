import { describe, it, expect } from 'vitest';

function validate(data: { name: string; email: string; country: string }) {
  const errors: Record<string, string> = {};
  if (!data.name.trim()) errors.name = 'Nome é obrigatório.';
  if (!data.email.trim()) {
    errors.email = 'E-mail é obrigatório.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'E-mail inválido.';
  }
  if (!data.country) errors.country = 'Selecione um país.';
  return errors;
}

describe('validate (lógica de validação do formulário)', () => {
  it('retorna erros quando todos os campos estão vazios', () => {
    const errors = validate({ name: '', email: '', country: '' });
    expect(errors).toEqual({
      name: 'Nome é obrigatório.',
      email: 'E-mail é obrigatório.',
      country: 'Selecione um país.',
    });
  });

  it('retorna erro para e-mail inválido', () => {
    const errors = validate({ name: 'João', email: 'invalido', country: 'br' });
    expect(errors.email).toBe('E-mail inválido.');
  });

  it('retorna objeto vazio para dados válidos', () => {
    const errors = validate({ name: 'Maria', email: 'maria@email.com', country: 'br' });
    expect(Object.keys(errors)).toHaveLength(0);
  });

  it('não valida espaços como nome preenchido', () => {
    const errors = validate({ name: '   ', email: 'a@b.com', country: 'br' });
    expect(errors.name).toBe('Nome é obrigatório.');
  });
});
