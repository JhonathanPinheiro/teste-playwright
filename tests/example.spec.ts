import { test, expect } from '@playwright/test';

test.describe('Navegação', () => {
  test('deve navegar entre as páginas @smoke', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: /Automação/ })).toBeVisible();

    await page.getByRole('link', { name: 'Formulário', exact: true }).click();
    await expect(page.getByText('Formulário de cadastro')).toBeVisible();

    await page.getByRole('link', { name: 'Componentes', exact: true }).click();
    await expect(page.getByText('Galeria de Componentes')).toBeVisible();

    await page.getByRole('link', { name: 'Home' }).click();
    await expect(page.getByRole('heading', { name: /Automação/ })).toBeVisible();
  });
});

test.describe('Formulário', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/form');
  });

  test('deve mostrar erros de validação ao submeter vazio', async ({ page }) => {
    await page.getByTestId('btn-submit').click();

    await expect(page.getByTestId('error-name')).toBeVisible();
    await expect(page.getByTestId('error-email')).toBeVisible();
    await expect(page.getByTestId('error-name')).toHaveText('Nome é obrigatório.');
    await expect(page.getByTestId('error-email')).toHaveText('E-mail é obrigatório.');
  });

  test('deve validar formato do e-mail', async ({ page }) => {
    await page.getByTestId('input-name').fill('João');
    await page.getByTestId('input-email').fill('email-invalido');
    await page.getByTestId('btn-submit').click();

    await expect(page.getByTestId('error-email')).toHaveText('E-mail inválido.');
  });

  test('deve submeter com sucesso @smoke', async ({ page }) => {
    await page.getByTestId('input-name').fill('Maria Silva');
    await page.getByTestId('input-email').fill('maria@email.com');
    await page.getByTestId('select-country').selectOption('br');
    await page.getByTestId('btn-submit').click();

    await expect(page.getByTestId('success-title')).toBeVisible();

    await page.getByTestId('new-submission').click();
    await expect(page.getByTestId('registration-form')).toBeVisible();
  });
});

test.describe('Componentes', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components');
  });

  test('deve exibir todos os botões', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Primary' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Secondary' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Danger' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Ghost' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Loading' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Disabled' })).toBeDisabled();
  });

  test('deve selecionar uma fruta no Select', async ({ page }) => {
    await page.getByTestId('select-fruit').selectOption('banana');
    await expect(page.getByTestId('fruit-selected')).toHaveText('Você escolheu: Banana');
  });

  test('deve exibir select com erro', async ({ page }) => {
    await expect(page.getByTestId('select-error')).toBeVisible();
    await expect(page.getByText('Campo obrigatório.')).toBeVisible();
  });
});
