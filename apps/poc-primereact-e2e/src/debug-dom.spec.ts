import { test } from '@playwright/test';

/**
 * Testes de debug para inspecionar o HTML renderizado pelo PrimeReact.
 * Útil para diagnosticar problemas de PassThrough, ARIA e estrutura DOM.
 * Executar: npx playwright test --config=apps/poc-primereact-e2e/playwright.config.ts -g "debug"
 */
test('debug — capturar HTML dos elementos-chave', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  // HTML das tabs
  const tabsHtml = await page
    .locator('[role="tablist"], .p-tabview-nav, nav')
    .first()
    .evaluate((el) => el.outerHTML)
    .catch(() => 'NÃO ENCONTRADO');
  console.log('=== TABS HTML ===');
  console.log(tabsHtml);

  // HTML do botão Próximo
  const buttonHtml = await page.locator('button').evaluateAll((els) =>
    els.map((el) => ({
      tag: el.tagName,
      text: el.textContent,
      role: el.getAttribute('role'),
      ariaLabel: el.getAttribute('aria-label'),
      html: el.outerHTML.substring(0, 300),
    })),
  );
  console.log('\n=== BOTÕES ===');
  console.log(JSON.stringify(buttonHtml, null, 2));

  // Tab headers com atributos ARIA
  const allTabHeaders = await page
    .locator('[data-pc-section="nav"], [data-pc-section="header"], [role="tab"]')
    .evaluateAll((els) =>
      els.map((el) => ({
        html: el.outerHTML.substring(0, 500),
        text: el.textContent,
        ariaSelected: el.getAttribute('aria-selected'),
      })),
    );
  console.log('\n=== TAB HEADERS ===');
  console.log(JSON.stringify(allTabHeaders, null, 2));

  // Inputs do formulário
  const inputs = await page.locator('input, select, textarea').evaluateAll((els) =>
    els.map((el) => ({
      tag: el.tagName,
      type: el.getAttribute('type'),
      id: el.id,
      name: el.getAttribute('name'),
      ariaLabel: el.getAttribute('aria-label'),
      ariaInvalid: el.getAttribute('aria-invalid'),
      ariaDescribedby: el.getAttribute('aria-describedby'),
    })),
  );
  console.log('\n=== INPUTS ===');
  console.log(JSON.stringify(inputs, null, 2));
});
