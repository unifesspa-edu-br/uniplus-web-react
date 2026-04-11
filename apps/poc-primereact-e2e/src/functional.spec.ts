import { test, expect } from '@playwright/test';

const CPF_VALIDO = '529.982.247-25';
const CPF_DIGITADO = '52998224725';
const CPF_MASCARADO = '***.***.***.25';
const NOME_COMPLETO = 'Maria da Silva Santos';
const EMAIL = 'maria.silva@example.com';
const DATA_NASCIMENTO = '1998-05-15';

async function preencherDadosPessoais(page: import('@playwright/test').Page) {
  const cpfInput = page.getByLabel(/cpf/i);
  await cpfInput.fill(CPF_DIGITADO);

  const nomeInput = page.getByLabel(/nome completo/i);
  await nomeInput.fill(NOME_COMPLETO);

  const emailInput = page.getByLabel(/email/i);
  await emailInput.fill(EMAIL);

  const nascimentoInput = page.getByLabel(/data de nascimento/i);
  await nascimentoInput.fill(DATA_NASCIMENTO);
}

async function avancarParaModalidade(page: import('@playwright/test').Page) {
  await preencherDadosPessoais(page);
  await page.getByRole('button', { name: /próximo/i }).click();
}

async function preencherModalidade(page: import('@playwright/test').Page) {
  await page.getByLabel(/ampla concorrência/i).check();

  const cursoDropdown = page.getByLabel(/1ª opção de curso/i).or(
    page.getByLabel(/curso/i)
  );
  await cursoDropdown.click();
  await page.getByRole('option').first().click();
}

async function avancarParaRevisao(page: import('@playwright/test').Page) {
  await avancarParaModalidade(page);
  await preencherModalidade(page);
  await page.getByRole('button', { name: /próximo/i }).click();
}

test.describe('Testes Funcionais — Fluxo de Inscrição (F01-F15)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('F01: Renderizar página com título "Inscrição — Processo Seletivo"', async ({
    page,
  }) => {
    await expect(
      page.getByRole('heading', { name: /inscrição.*processo seletivo/i })
    ).toBeVisible();
  });

  test('F02: Exibir header Gov.br com "Sistema Unificado CEPS"', async ({
    page,
  }) => {
    const header = page.getByRole('banner').or(page.locator('header'));
    await expect(header).toBeVisible();
    await expect(header.getByText(/sistema unificado ceps/i)).toBeVisible();
  });

  test('F03: Exibir footer com "Universidade Federal do Sul e Sudeste do Pará"', async ({
    page,
  }) => {
    const footer = page
      .getByRole('contentinfo')
      .or(page.locator('footer'));
    await expect(footer).toBeVisible();
    await expect(
      footer.getByText(/universidade federal do sul e sudeste do pará/i)
    ).toBeVisible();
  });

  test('F04: Tab "Dados Pessoais" está ativa inicialmente', async ({
    page,
  }) => {
    const tab = page.getByRole('tab', { name: /dados pessoais/i });
    await expect(tab).toBeVisible();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
  });

  test('F05: Preencher CPF e ver máscara formatada', async ({ page }) => {
    const cpfInput = page.getByLabel(/cpf/i);
    await cpfInput.fill(CPF_DIGITADO);
    await expect(cpfInput).toHaveValue(CPF_VALIDO);
  });

  test('F06: Preencher todos os campos de dados pessoais e avançar para tab "Modalidade"', async ({
    page,
  }) => {
    await preencherDadosPessoais(page);
    await page.getByRole('button', { name: /próximo/i }).click();

    const tabModalidade = page.getByRole('tab', { name: /modalidade/i });
    await expect(tabModalidade).toHaveAttribute('aria-selected', 'true');
  });

  test('F07: Selecionar modalidade de concorrência (radio button AC)', async ({
    page,
  }) => {
    await avancarParaModalidade(page);

    const radioAC = page.getByLabel(/ampla concorrência/i);
    await radioAC.check();
    await expect(radioAC).toBeChecked();
  });

  test('F08: Selecionar 1ª opção de curso no dropdown', async ({ page }) => {
    await avancarParaModalidade(page);

    const cursoDropdown = page.getByLabel(/1ª opção de curso/i).or(
      page.getByLabel(/curso/i)
    );
    await cursoDropdown.click();

    const primeiraOpcao = page.getByRole('option').first();
    await primeiraOpcao.click();

    await expect(cursoDropdown).not.toHaveValue('');
  });

  test('F09: Avançar para tab "Revisão"', async ({ page }) => {
    await avancarParaRevisao(page);

    const tabRevisao = page.getByRole('tab', { name: /revisão/i });
    await expect(tabRevisao).toHaveAttribute('aria-selected', 'true');
  });

  test('F10: Ver dados na tabela de revisão (CPF mascarado)', async ({
    page,
  }) => {
    await avancarParaRevisao(page);

    const tabela = page.getByRole('table').or(page.locator('table'));
    await expect(tabela).toBeVisible();

    await expect(page.getByText(CPF_MASCARADO)).toBeVisible();
    await expect(page.getByText(NOME_COMPLETO)).toBeVisible();
    await expect(page.getByText(EMAIL)).toBeVisible();
  });

  test('F11: Botão "Voltar" retorna para tab anterior', async ({ page }) => {
    await avancarParaRevisao(page);

    await page.getByRole('button', { name: /voltar/i }).click();

    const tabModalidade = page.getByRole('tab', { name: /modalidade/i });
    await expect(tabModalidade).toHaveAttribute('aria-selected', 'true');
  });

  test('F12: Botão "Confirmar inscrição" abre dialog', async ({ page }) => {
    await avancarParaRevisao(page);

    await page
      .getByRole('button', { name: /confirmar inscrição/i })
      .click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
  });

  test('F13: Dialog mostra resumo com dados do candidato', async ({
    page,
  }) => {
    await avancarParaRevisao(page);

    await page
      .getByRole('button', { name: /confirmar inscrição/i })
      .click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(NOME_COMPLETO)).toBeVisible();
    await expect(dialog.getByText(CPF_MASCARADO)).toBeVisible();
  });

  test('F14: Confirmar inscrição mostra message de sucesso', async ({
    page,
  }) => {
    await avancarParaRevisao(page);

    await page
      .getByRole('button', { name: /confirmar inscrição/i })
      .click();

    const dialog = page.getByRole('dialog');
    await dialog.getByRole('button', { name: /confirmar/i }).click();

    await expect(
      page.getByText(/inscrição.*realizada.*sucesso/i)
    ).toBeVisible();
  });

  test('F15: Botão "Nova inscrição" reseta o formulário', async ({
    page,
  }) => {
    await avancarParaRevisao(page);

    await page
      .getByRole('button', { name: /confirmar inscrição/i })
      .click();

    const dialog = page.getByRole('dialog');
    await dialog.getByRole('button', { name: /confirmar/i }).click();

    await page
      .getByRole('button', { name: /nova inscrição/i })
      .click();

    const tabDadosPessoais = page.getByRole('tab', {
      name: /dados pessoais/i,
    });
    await expect(tabDadosPessoais).toHaveAttribute('aria-selected', 'true');

    const cpfInput = page.getByLabel(/cpf/i);
    await expect(cpfInput).toHaveValue('');
  });
});
