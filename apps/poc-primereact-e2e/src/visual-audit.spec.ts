import { test, type Page } from '@playwright/test';

const SCREENSHOTS_DIR = 'apps/poc-primereact-e2e/screenshots';

/** Helper: preencher dados pessoais e avançar */
async function preencherTab1EAvancar(page: Page) {
  await page.getByLabel('CPF').fill('52998224725');
  await page.getByLabel('Nome completo').fill('Maria da Silva Santos');
  await page.getByLabel('Email').fill('maria.silva@email.com');
  await page.getByLabel('Data de nascimento').fill('1990-05-15');
  await page.getByRole('button', { name: /Próximo/i }).click();
  await page.waitForTimeout(300);
}

/** Helper: selecionar modalidade e curso */
async function preencherTab2EAvancar(page: Page) {
  await page.getByLabel('Ampla Concorrência (AC)').click();
  // PrimeReact Dropdown: clicar no container (não no input readonly)
  await page.locator('[data-pc-name="dropdown"]').first().click();
  await page.waitForTimeout(300);
  // Selecionar primeiro item da lista
  await page.locator('[data-pc-section="item"]').first().click();
  await page.waitForTimeout(200);
  await page.getByRole('button', { name: /Próximo/i }).click();
  await page.waitForTimeout(300);
}

test.describe('Auditoria visual Gov.br DS — Screenshots de navegação', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('01 — Página inicial (estado completo)', async ({ page }) => {
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/01-pagina-inicial.png`,
      fullPage: true,
    });
  });

  test('02 — Tab key: navegar campo a campo capturando focus ring', async ({ page }) => {
    // Primeiro Tab — skip link (sr-only, aparece com focus)
    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/02-tab-01-skip-link.png`,
      fullPage: true,
    });

    // Tab nos headers das tabs do TabView
    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/02-tab-02-tabheader-focus.png`,
      fullPage: true,
    });

    // Tab — CPF
    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/02-tab-03-cpf-focus.png`,
      fullPage: true,
    });

    // Tab — Nome
    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/02-tab-04-nome-focus.png`,
      fullPage: true,
    });

    // Tab — Email
    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/02-tab-05-email-focus.png`,
      fullPage: true,
    });

    // Tab — Data de nascimento
    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/02-tab-06-data-focus.png`,
      fullPage: true,
    });

    // Tab — Botão Próximo
    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/02-tab-07-botao-proximo-focus.png`,
      fullPage: true,
    });
  });

  test('03 — Shift+Tab: navegação reversa', async ({ page }) => {
    const botaoProximo = page.getByRole('button', { name: /Próximo/i });
    await botaoProximo.focus();
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/03-shift-tab-01-botao-focus.png`,
      fullPage: true,
    });

    await page.keyboard.press('Shift+Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/03-shift-tab-02-campo-anterior.png`,
      fullPage: true,
    });

    await page.keyboard.press('Shift+Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/03-shift-tab-03-campo-anterior.png`,
      fullPage: true,
    });

    await page.keyboard.press('Shift+Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/03-shift-tab-04-campo-anterior.png`,
      fullPage: true,
    });

    await page.keyboard.press('Shift+Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/03-shift-tab-05-cpf-focus.png`,
      fullPage: true,
    });
  });

  test('04 — Tab 1: Dados pessoais preenchidos', async ({ page }) => {
    await page.getByLabel('CPF').fill('52998224725');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/04-cpf-preenchido.png`,
      fullPage: true,
    });

    await page.getByLabel('Nome completo').fill('Maria da Silva Santos');
    await page.getByLabel('Email').fill('maria.silva@email.com');
    await page.getByLabel('Data de nascimento').fill('1990-05-15');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/04-dados-pessoais-preenchidos.png`,
      fullPage: true,
    });
  });

  test('05 — Validação: campos com erro', async ({ page }) => {
    await page.getByLabel('CPF').click();
    await page.getByLabel('Nome completo').click();
    await page.getByLabel('Email').click();
    await page.getByLabel('Data de nascimento').click();
    await page.click('h1');
    await page.waitForTimeout(500);
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/05-campos-com-erro.png`,
      fullPage: true,
    });
  });

  test('06 — Avançar para Tab 2: Modalidade', async ({ page }) => {
    await preencherTab1EAvancar(page);
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/06-tab-modalidade.png`,
      fullPage: true,
    });
  });

  test('07 — Tab 2: Selecionar modalidade e curso', async ({ page }) => {
    await preencherTab1EAvancar(page);

    await page.getByLabel('Ampla Concorrência (AC)').click();
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/07-modalidade-selecionada.png`,
      fullPage: true,
    });

    // Abrir dropdown do curso
    await page.locator('[data-pc-name="dropdown"]').first().click();
    await page.waitForTimeout(300);
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/07-dropdown-aberto.png`,
      fullPage: true,
    });

    // Selecionar curso
    await page.locator('[data-pc-section="item"]').first().click();
    await page.waitForTimeout(200);
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/07-curso-selecionado.png`,
      fullPage: true,
    });
  });

  test('08 — Tab 2: Tab key nos radio buttons e dropdown', async ({ page }) => {
    await preencherTab1EAvancar(page);

    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/08-tab-radio-focus.png`,
      fullPage: true,
    });

    await page.keyboard.press('ArrowDown');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/08-radio-arrow-down.png`,
      fullPage: true,
    });
  });

  test('09 — Tab 3: Revisão dos dados', async ({ page }) => {
    await preencherTab1EAvancar(page);
    await preencherTab2EAvancar(page);
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/09-tab-revisao.png`,
      fullPage: true,
    });
  });

  test('10 — Dialog de confirmação', async ({ page }) => {
    await preencherTab1EAvancar(page);
    await preencherTab2EAvancar(page);

    await page.getByRole('button', { name: /Confirmar inscrição/i }).click();
    await page.waitForTimeout(300);
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/10-dialog-confirmacao.png`,
      fullPage: true,
    });
  });

  test('11 — Sucesso após confirmação', async ({ page }) => {
    await preencherTab1EAvancar(page);
    await preencherTab2EAvancar(page);

    await page.getByRole('button', { name: /Confirmar inscrição/i }).click();
    await page.waitForTimeout(300);

    // Confirmar no dialog — há dois botões "Confirmar inscrição" na página
    const confirmarBtn = page.getByRole('button', { name: /Confirmar inscrição/i }).last();
    await confirmarBtn.click();
    await page.waitForTimeout(300);
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/11-sucesso.png`,
      fullPage: true,
    });
  });

  test('12 — Focus ring close-up em input', async ({ page }) => {
    const cpfInput = page.getByLabel('CPF');
    await cpfInput.focus();
    const box = await cpfInput.boundingBox();
    if (box) {
      await page.screenshot({
        path: `${SCREENSHOTS_DIR}/12-focus-ring-input-closeup.png`,
        clip: {
          x: Math.max(0, box.x - 20),
          y: Math.max(0, box.y - 20),
          width: box.width + 40,
          height: box.height + 40,
        },
      });
    }
  });

  test('13 — Focus ring close-up em botão', async ({ page }) => {
    const botao = page.getByRole('button', { name: /Próximo/i });
    await botao.focus();
    const box = await botao.boundingBox();
    if (box) {
      await page.screenshot({
        path: `${SCREENSHOTS_DIR}/13-focus-ring-botao-closeup.png`,
        clip: {
          x: Math.max(0, box.x - 20),
          y: Math.max(0, box.y - 20),
          width: box.width + 40,
          height: box.height + 40,
        },
      });
    }
  });

  test('14 — Header Gov.br close-up', async ({ page }) => {
    const header = page.getByRole('banner');
    const box = await header.boundingBox();
    if (box) {
      await page.screenshot({
        path: `${SCREENSHOTS_DIR}/14-header-govbr-closeup.png`,
        clip: { x: box.x, y: box.y, width: box.width, height: box.height },
      });
    }
  });

  test('15 — Footer Gov.br close-up', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    await footer.scrollIntoViewIfNeeded();
    const box = await footer.boundingBox();
    if (box) {
      await page.screenshot({
        path: `${SCREENSHOTS_DIR}/15-footer-govbr-closeup.png`,
        clip: { x: box.x, y: box.y, width: box.width, height: box.height },
      });
    }
  });
});
