import { test } from '@playwright/test';

const DIR = 'apps/poc-primereact-e2e/screenshots/debug';

test('Dropdown — Tab deve mostrar focus ring dashed dourado', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  // Tab sequencial até chegar no dropdown
  const visited: string[] = [];
  for (let i = 0; i < 15; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(50);
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      const cs = getComputedStyle(el);
      const parent = el.closest('[data-pc-name="dropdown"]');
      return {
        tag: el.tagName.toLowerCase(),
        id: el.id,
        type: (el as HTMLInputElement).type,
        role: el.getAttribute('role'),
        outlineStyle: cs.outlineStyle,
        outlineColor: cs.outlineColor,
        outlineWidth: cs.outlineWidth,
        isInsideDropdown: !!parent,
        parentDataPcName: el.parentElement?.getAttribute('data-pc-name') ?? '',
        className: el.className.substring(0, 100),
      };
    });
    visited.push(`${info.tag}#${info.id}(${info.type}) outline:${info.outlineStyle}/${info.outlineWidth} dropdown:${info.isInsideDropdown}`);

    if (info.isInsideDropdown) {
      await page.screenshot({ path: `${DIR}/dropdown-focus-tab-${i}.png`, fullPage: true });

      // Close-up do dropdown focado
      const dropdown = page.locator('[data-pc-name="dropdown"]').first();
      const box = await dropdown.boundingBox();
      if (box) {
        await page.screenshot({
          path: `${DIR}/dropdown-focus-closeup-${i}.png`,
          clip: { x: Math.max(0, box.x - 10), y: Math.max(0, box.y - 10), width: box.width + 20, height: box.height + 20 },
        });
      }
    }
  }

  console.log('=== TAB SEQUENCE ===');
  visited.forEach((v) => console.log(v));
});
