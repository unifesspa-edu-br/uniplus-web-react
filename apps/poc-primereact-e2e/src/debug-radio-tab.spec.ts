import { test, expect } from '@playwright/test';

const DIR = 'apps/poc-primereact-e2e/screenshots/debug';

test('Radio — Tab deve focar o primeiro radio na aba Documentos', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  // Ir para aba Documentos
  await page.locator('[role="tab"]', { hasText: 'Documentos' }).click();
  await page.waitForTimeout(200);

  // Tab sequencial para encontrar o radio
  const visited: string[] = [];
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(50);
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      return {
        tag: el?.tagName?.toLowerCase() ?? 'body',
        id: el?.id ?? '',
        type: (el as HTMLInputElement)?.type ?? '',
        name: (el as HTMLInputElement)?.name ?? '',
        role: el?.getAttribute('role') ?? '',
      };
    });
    visited.push(`${info.tag}#${info.id || info.name || info.role || '?'}(${info.type})`);

    // Se focou um radio, capturar screenshot
    if (info.type === 'radio') {
      await page.screenshot({ path: `${DIR}/radio-tab-focused.png`, fullPage: true });
      break;
    }
  }

  console.log('=== TAB SEQUENCE ===');
  console.log(visited.join(' → '));

  // Verificar que pelo menos um radio foi visitado
  const radioVisited = visited.some((v) => v.includes('radio'));
  expect(radioVisited).toBe(true);

  // Verificar que seta para baixo navega entre radios
  await page.keyboard.press('ArrowDown');
  await page.waitForTimeout(100);
  const afterArrow = await page.evaluate(() => {
    const el = document.activeElement as HTMLInputElement;
    return { id: el?.id, checked: el?.checked, name: el?.name };
  });
  console.log('After ArrowDown:', afterArrow);
  await page.screenshot({ path: `${DIR}/radio-arrow-down.png`, fullPage: true });

  // Space deve selecionar
  await page.keyboard.press('Space');
  await page.waitForTimeout(100);
  await page.screenshot({ path: `${DIR}/radio-space-select.png`, fullPage: true });
});
