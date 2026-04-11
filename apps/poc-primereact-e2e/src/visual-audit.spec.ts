import { test, type Page } from '@playwright/test';

const SCREENSHOTS_DIR = 'apps/poc-primereact-e2e/screenshots';

/** Helper: preencher dados pessoais e avançar */
async function preencherTab1EAvancar(page: Page) {
  await page.getByLabel('Nome completo').fill('Maria da Silva');
  await page.getByLabel('CPF').fill('52998224725');
  await page.getByLabel('E-mail').fill('maria@email.com');
  // Abrir dropdown Curso
  await page.locator('[data-pc-name="dropdown"]').first().click();
  await page.waitForTimeout(200);
  await page.locator('[data-pc-section="item"]').first().click();
  await page.waitForTimeout(200);
  // Abrir dropdown Cidade
  await page.locator('[data-pc-name="dropdown"]').nth(1).click();
  await page.waitForTimeout(200);
  await page.locator('[data-pc-section="item"]').first().click();
  await page.waitForTimeout(200);
  // Avançar
  await page.getByRole('button', { name: /Próximo/i }).click();
  await page.waitForTimeout(300);
}

/** Helper: selecionar modalidade e opção de curso */
async function preencherTab2EAvancar(page: Page) {
  await page.getByLabel('Ampla Concorrência').click();
  await page.getByLabel('1ª Opção').click();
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

    // Tab — Nome completo
    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/02-tab-03-nome-focus.png`,
      fullPage: true,
    });

    // Tab — CPF
    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/02-tab-04-cpf-focus.png`,
      fullPage: true,
    });

    // Tab — E-mail
    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/02-tab-05-email-focus.png`,
      fullPage: true,
    });

    // Tab — Dropdown Curso pretendido
    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/02-tab-06-curso-focus.png`,
      fullPage: true,
    });

    // Tab — Dropdown Cidade
    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/02-tab-07-cidade-focus.png`,
      fullPage: true,
    });

    // Tab — Botão Próximo
    await page.keyboard.press('Tab');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/02-tab-08-botao-proximo-focus.png`,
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
      path: `${SCREENSHOTS_DIR}/03-shift-tab-05-campo-anterior.png`,
      fullPage: true,
    });
  });

  test('04 — Tab 1: Dados pessoais preenchidos', async ({ page }) => {
    await page.getByLabel('Nome completo').fill('Maria da Silva');
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/04-nome-preenchido.png`,
      fullPage: true,
    });

    await page.getByLabel('CPF').fill('52998224725');
    await page.getByLabel('E-mail').fill('maria@email.com');
    // Abrir dropdown Curso
    await page.locator('[data-pc-name="dropdown"]').first().click();
    await page.waitForTimeout(200);
    await page.locator('[data-pc-section="item"]').first().click();
    await page.waitForTimeout(200);
    // Abrir dropdown Cidade
    await page.locator('[data-pc-name="dropdown"]').nth(1).click();
    await page.waitForTimeout(200);
    await page.locator('[data-pc-section="item"]').first().click();
    await page.waitForTimeout(200);
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/04-dados-pessoais-preenchidos.png`,
      fullPage: true,
    });
  });

  test('05 — Validação: campos com erro', async ({ page }) => {
    await page.getByLabel('Nome completo').click();
    await page.getByLabel('CPF').click();
    await page.getByLabel('E-mail').click();
    await page.click('h1');
    await page.waitForTimeout(500);
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/05-campos-com-erro.png`,
      fullPage: true,
    });
  });

  test('06 — Avançar para Tab 2: Documentos', async ({ page }) => {
    await preencherTab1EAvancar(page);
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/06-tab-documentos.png`,
      fullPage: true,
    });
  });

  test('07 — Tab 2: Selecionar modalidade e opção de curso', async ({ page }) => {
    await preencherTab1EAvancar(page);

    await page.getByLabel('Ampla Concorrência').click();
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/07-modalidade-selecionada.png`,
      fullPage: true,
    });

    await page.getByLabel('1ª Opção').click();
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/07-opcao-curso-selecionada.png`,
      fullPage: true,
    });
  });

  test('08 — Tab 2: Tab key nos radio buttons', async ({ page }) => {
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

    await page.getByRole('button', { name: /Enviar Inscrição/i }).click();
    await page.waitForTimeout(300);
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/10-dialog-confirmacao.png`,
      fullPage: true,
    });
  });

  test('11 — Sucesso após confirmação', async ({ page }) => {
    await preencherTab1EAvancar(page);
    await preencherTab2EAvancar(page);

    await page.getByRole('button', { name: /Enviar Inscrição/i }).click();
    await page.waitForTimeout(300);

    // Confirmar no dialog
    await page.getByRole('button', { name: /Confirmar$/i }).click();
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
