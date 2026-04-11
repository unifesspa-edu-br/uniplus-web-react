import { test, type Page } from '@playwright/test';

const DIR = 'apps/poc-primereact-e2e/screenshots/debug';

async function preencherTab1(page: Page) {
  await page.fill('#nomeCompleto', 'Maria da Silva');
  await page.fill('#cpf', '529.982.247-25');
  await page.fill('#email', 'maria@email.com');
}

test.describe('Diagnóstico visual — problemas reportados', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('P1 — Dropdown select: seta deve ficar na mesma linha do texto', async ({ page }) => {
    // Screenshot full page mostrando os dropdowns
    await page.screenshot({ path: `${DIR}/p1-dropdowns-full.png`, fullPage: true });

    // Close-up do dropdown Curso
    const dropdownCurso = page.locator('[data-pc-name="dropdown"]').first();
    const box1 = await dropdownCurso.boundingBox();
    if (box1) {
      await page.screenshot({
        path: `${DIR}/p1-dropdown-curso-closeup.png`,
        clip: { x: Math.max(0, box1.x - 5), y: Math.max(0, box1.y - 30), width: box1.width + 10, height: box1.height + 40 },
      });
    }

    // Abrir dropdown e capturar com opções
    await dropdownCurso.click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${DIR}/p1-dropdown-aberto.png`, fullPage: true });

    // DOM do dropdown para debug
    const html = await dropdownCurso.evaluate((el) => el.outerHTML.substring(0, 1500));
    console.log('=== DROPDOWN HTML ===');
    console.log(html);
  });

  test('P2 — Radio button: centro azul pequeno, não preenchimento total', async ({ page }) => {
    // Ir para tab Documentos
    await page.locator('[role="tab"]', { hasText: 'Documentos' }).click();
    await page.waitForTimeout(200);

    // Capturar antes de selecionar
    await page.screenshot({ path: `${DIR}/p2-radios-antes.png`, fullPage: true });

    // Selecionar Ampla Concorrência — clicar na label (input é sr-only)
    await page.locator('label[for="mod-AC"]').click();
    await page.waitForTimeout(200);

    // Screenshot full page com radio selecionado
    await page.screenshot({ path: `${DIR}/p2-radios-selecionado.png`, fullPage: true });

    // Close-up do radio selecionado — usar o box visual, não o input sr-only
    const radioBox = page.locator('[data-pc-name="radiobutton"][data-p-checked="true"] .govbr-radio-box');
    const box = await radioBox.boundingBox();
    if (box) {
      await page.screenshot({
        path: `${DIR}/p2-radio-closeup.png`,
        clip: { x: Math.max(0, box.x - 10), y: Math.max(0, box.y - 10), width: box.width + 80, height: box.height + 20 },
      });
    }

    // DOM do radio
    const html = await page.locator('[data-pc-name="radiobutton"]').first().evaluate(
      (el) => el.outerHTML.substring(0, 800),
    );
    console.log('=== RADIO HTML ===');
    console.log(html);
  });

  test('P3 — Dialog: botões Cancelar (cinza) e Confirmar (verde)', async ({ page }) => {
    await page.locator('[role="tab"]', { hasText: 'Revisão' }).click();
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /Enviar Inscrição/i }).click();
    await page.waitForTimeout(300);

    // Full screenshot do dialog
    await page.screenshot({ path: `${DIR}/p3-dialog-full.png`, fullPage: true });

    // Close-up do dialog
    const dialog = page.locator('[role="dialog"]');
    const box = await dialog.boundingBox();
    if (box) {
      await page.screenshot({
        path: `${DIR}/p3-dialog-closeup.png`,
        clip: { x: Math.max(0, box.x - 10), y: Math.max(0, box.y - 10), width: box.width + 20, height: box.height + 20 },
      });
    }

    // DOM dos botões do dialog
    const buttons = await page.locator('[role="dialog"] button').evaluateAll(
      (els) => els.map((el) => ({ text: el.textContent, className: el.className, html: el.outerHTML.substring(0, 500) })),
    );
    console.log('=== DIALOG BUTTONS ===');
    console.log(JSON.stringify(buttons, null, 2));
  });
});
