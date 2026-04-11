import { test } from '@playwright/test';

/**
 * Testes de debug para inspecionar a estrutura DOM do TabView PrimeReact.
 * Útil para diagnosticar problemas de PassThrough e estilização das tabs.
 * Executar: npx playwright test --config=apps/poc-primereact-e2e/playwright.config.ts -g "debug"
 */
test('debug — HTML detalhado das tabs', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  // Estrutura dos <li> dentro do tablist
  const tabList = await page
    .locator('[role="tablist"]')
    .first()
    .evaluate((el) => {
      const items = el.querySelectorAll('li');
      return Array.from(items).map((li) => ({
        outerHTML: li.outerHTML,
        className: li.className,
        attrs: Array.from(li.attributes).map((a) => `${a.name}="${a.value}"`),
      }));
    });
  console.log('=== TAB LIST ITEMS ===');
  console.log(JSON.stringify(tabList, null, 2));

  // Root do TabView
  const tabviewRoot = await page
    .locator('[data-pc-name="tabview"]')
    .first()
    .evaluate((el) => ({
      className: el.className,
      html: el.outerHTML.substring(0, 500),
    }))
    .catch(() => 'NOT FOUND');
  console.log('\n=== TABVIEW ROOT ===');
  console.log(JSON.stringify(tabviewRoot, null, 2));

  // Computed styles da tab ativa
  const activeTabStyles = await page
    .locator('[role="tab"][aria-selected="true"]')
    .first()
    .evaluate((el) => {
      const style = getComputedStyle(el);
      const parent = el.parentElement;
      const parentStyle = parent ? getComputedStyle(parent) : null;
      return {
        link: {
          color: style.color,
          fontSize: style.fontSize,
          fontWeight: style.fontWeight,
          textDecoration: style.textDecoration,
        },
        parentLi: parentStyle
          ? {
              borderBottom: parentStyle.borderBottom,
              borderBottomColor: parentStyle.borderBottomColor,
              borderBottomWidth: parentStyle.borderBottomWidth,
              marginBottom: parentStyle.marginBottom,
            }
          : null,
      };
    });
  console.log('\n=== ACTIVE TAB STYLES ===');
  console.log(JSON.stringify(activeTabStyles, null, 2));

  // Dropdown structure
  const dropdowns = await page.locator('[data-pc-name="dropdown"]').evaluateAll((els) =>
    els.map((el) => ({
      html: el.outerHTML.substring(0, 500),
      className: el.className,
    })),
  );
  console.log('\n=== DROPDOWNS ===');
  console.log(JSON.stringify(dropdowns, null, 2));
});
