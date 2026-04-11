import { test, expect } from '@playwright/test';

test.describe('Testes de Design Tokens Gov.br DS (T1-T8)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('T1: Focus ring deve ser dashed com cor #c2850c (gold)', async ({
    page,
  }) => {
    const cpfInput = page.getByLabel(/cpf/i);
    await cpfInput.focus();

    const outlineStyle = await cpfInput.evaluate((el) => {
      const styles = window.getComputedStyle(el);
      return {
        outlineStyle: styles.outlineStyle,
        outlineColor: styles.outlineColor,
      };
    });

    expect(outlineStyle.outlineStyle).toBe('dashed');
    // #c2850c em rgb = rgb(194, 133, 12)
    expect(outlineStyle.outlineColor).toBe('rgb(194, 133, 12)');
  });

  test('T2: Botao primario background-color #1351b4', async ({ page }) => {
    const botao = page.getByRole('button', { name: /próximo/i });

    const bgColor = await botao.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor;
    });

    // #1351b4 em rgb = rgb(19, 81, 180)
    expect(bgColor).toBe('rgb(19, 81, 180)');
  });

  test('T3: Botao primario hover muda cor', async ({ page }) => {
    const botao = page.getByRole('button', { name: /próximo/i });

    const corOriginal = await botao.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor;
    });

    await botao.hover();

    const corHover = await botao.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor;
    });

    expect(corHover).not.toBe(corOriginal);
  });

  test('T4: Header Gov.br fundo escuro (#071d41)', async ({ page }) => {
    const header = page.getByRole('banner').or(page.locator('header'));

    const bgColor = await header.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor;
    });

    // #071d41 em rgb = rgb(7, 29, 65)
    expect(bgColor).toBe('rgb(7, 29, 65)');
  });

  test('T5: Footer fundo escuro (#071d41)', async ({ page }) => {
    const footer = page
      .getByRole('contentinfo')
      .or(page.locator('footer'));

    const bgColor = await footer.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor;
    });

    // #071d41 em rgb = rgb(7, 29, 65)
    expect(bgColor).toBe('rgb(7, 29, 65)');
  });

  test('T6: Tab ativa deve ter border-bottom visivel', async ({ page }) => {
    const tabAtiva = page.getByRole('tab', { name: /dados pessoais/i });

    const borderBottom = await tabAtiva.evaluate((el) => {
      const styles = window.getComputedStyle(el);
      return {
        borderBottomWidth: styles.borderBottomWidth,
        borderBottomStyle: styles.borderBottomStyle,
      };
    });

    expect(parseFloat(borderBottom.borderBottomWidth)).toBeGreaterThanOrEqual(2);
    expect(borderBottom.borderBottomStyle).not.toBe('none');
  });

  test('T7: Input com erro deve ter borda vermelha (danger)', async ({
    page,
  }) => {
    // Tentar avançar sem preencher campos para acionar validação
    await page.getByRole('button', { name: /próximo/i }).click();

    // Pelo menos um campo obrigatório deve mostrar erro
    const cpfInput = page.getByLabel(/cpf/i);

    const borderColor = await cpfInput.evaluate((el) => {
      return window.getComputedStyle(el).borderColor;
    });

    // Vermelho danger — pode ser variações de vermelho
    const rgbMatch = borderColor.match(
      /rgb\((\d+),\s*(\d+),\s*(\d+)\)/
    );
    expect(rgbMatch).not.toBeNull();

    if (rgbMatch) {
      const [, r, g, b] = rgbMatch.map(Number);
      // Canal vermelho deve ser dominante (borda de erro)
      expect(r).toBeGreaterThan(g);
      expect(r).toBeGreaterThan(b);
    }
  });

  test('T8: Body font-family inclui Rawline ou sans-serif', async ({
    page,
  }) => {
    const fontFamily = await page.evaluate(() => {
      return window.getComputedStyle(document.body).fontFamily;
    });

    const hasExpectedFont =
      fontFamily.toLowerCase().includes('rawline') ||
      fontFamily.toLowerCase().includes('sans-serif');

    expect(hasExpectedFont).toBe(true);
  });
});
