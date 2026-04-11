import { test, expect } from '@playwright/test';

const CPF_DIGITADO = '52998224725';
const NOME_COMPLETO = 'Maria da Silva Santos';
const EMAIL = 'maria.silva@example.com';
const DATA_NASCIMENTO = '1998-05-15';

async function preencherDadosPessoaisEAvancar(
  page: import('@playwright/test').Page
) {
  await page.getByLabel(/cpf/i).fill(CPF_DIGITADO);
  await page.getByLabel(/nome completo/i).fill(NOME_COMPLETO);
  await page.getByLabel(/email/i).fill(EMAIL);
  await page.getByLabel(/data de nascimento/i).fill(DATA_NASCIMENTO);
  await page.getByRole('button', { name: /próximo/i }).click();
}

async function preencherModalidadeEAvancar(
  page: import('@playwright/test').Page
) {
  await page.getByLabel(/ampla concorrência/i).check();
  const cursoDropdown = page.getByLabel(/1ª opção de curso/i).or(
    page.getByLabel(/curso/i)
  );
  await cursoDropdown.click();
  await page.getByRole('option').first().click();
  await page.getByRole('button', { name: /próximo/i }).click();
}

test.describe(
  'Testes de Acessibilidade de Teclado (K01-K17)',
  () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/');
    });

    test('K01: Tab navega do CPF para Nome completo', async ({ page }) => {
      const cpfInput = page.getByLabel(/cpf/i);
      await cpfInput.focus();
      await page.keyboard.press('Tab');

      const nomeInput = page.getByLabel(/nome completo/i);
      await expect(nomeInput).toBeFocused();
    });

    test('K02: Tab navega de Nome completo para Email', async ({ page }) => {
      const nomeInput = page.getByLabel(/nome completo/i);
      await nomeInput.focus();
      await page.keyboard.press('Tab');

      const emailInput = page.getByLabel(/email/i);
      await expect(emailInput).toBeFocused();
    });

    test('K03: Tab navega de Email para Data de nascimento', async ({
      page,
    }) => {
      const emailInput = page.getByLabel(/email/i);
      await emailInput.focus();
      await page.keyboard.press('Tab');

      const nascimentoInput = page.getByLabel(/data de nascimento/i);
      await expect(nascimentoInput).toBeFocused();
    });

    test('K04: Tab navega de Data de nascimento para botao Proximo', async ({
      page,
    }) => {
      const nascimentoInput = page.getByLabel(/data de nascimento/i);
      await nascimentoInput.focus();
      await page.keyboard.press('Tab');

      const botaoProximo = page.getByRole('button', { name: /próximo/i });
      await expect(botaoProximo).toBeFocused();
    });

    test('K05: Enter ativa botao focado', async ({ page }) => {
      await page.getByLabel(/cpf/i).fill(CPF_DIGITADO);
      await page.getByLabel(/nome completo/i).fill(NOME_COMPLETO);
      await page.getByLabel(/email/i).fill(EMAIL);
      await page.getByLabel(/data de nascimento/i).fill(DATA_NASCIMENTO);

      const botaoProximo = page.getByRole('button', { name: /próximo/i });
      await botaoProximo.focus();
      await page.keyboard.press('Enter');

      const tabModalidade = page.getByRole('tab', { name: /modalidade/i });
      await expect(tabModalidade).toHaveAttribute('aria-selected', 'true');
    });

    test('K06: Tab navega até o botao Proximo na tab Dados Pessoais', async ({
      page,
    }) => {
      await page.getByLabel(/cpf/i).focus();

      // Tab por todos os campos até chegar ao botão
      await page.keyboard.press('Tab'); // nome
      await page.keyboard.press('Tab'); // email
      await page.keyboard.press('Tab'); // data nascimento
      await page.keyboard.press('Tab'); // botão próximo

      const botaoProximo = page.getByRole('button', { name: /próximo/i });
      await expect(botaoProximo).toBeFocused();
    });

    test('K07: Space ativa botao focado', async ({ page }) => {
      await page.getByLabel(/cpf/i).fill(CPF_DIGITADO);
      await page.getByLabel(/nome completo/i).fill(NOME_COMPLETO);
      await page.getByLabel(/email/i).fill(EMAIL);
      await page.getByLabel(/data de nascimento/i).fill(DATA_NASCIMENTO);

      const botaoProximo = page.getByRole('button', { name: /próximo/i });
      await botaoProximo.focus();
      await page.keyboard.press('Space');

      const tabModalidade = page.getByRole('tab', { name: /modalidade/i });
      await expect(tabModalidade).toHaveAttribute('aria-selected', 'true');
    });

    test('K08: Shift+Tab navega para trás entre campos', async ({ page }) => {
      const nomeInput = page.getByLabel(/nome completo/i);
      await nomeInput.focus();
      await page.keyboard.press('Shift+Tab');

      const cpfInput = page.getByLabel(/cpf/i);
      await expect(cpfInput).toBeFocused();
    });

    test('K09: Radio buttons navegam com seta para baixo', async ({
      page,
    }) => {
      await preencherDadosPessoaisEAvancar(page);

      const primeiroRadio = page
        .getByRole('radio')
        .first();
      await primeiroRadio.focus();
      await page.keyboard.press('ArrowDown');

      const segundoRadio = page.getByRole('radio').nth(1);
      await expect(segundoRadio).toBeFocused();
    });

    test('K10: Radio buttons navegam com seta para cima', async ({
      page,
    }) => {
      await preencherDadosPessoaisEAvancar(page);

      const segundoRadio = page.getByRole('radio').nth(1);
      await segundoRadio.focus();
      await page.keyboard.press('ArrowUp');

      const primeiroRadio = page.getByRole('radio').first();
      await expect(primeiroRadio).toBeFocused();
    });

    test('K11: Dropdown abre com Enter', async ({ page }) => {
      await preencherDadosPessoaisEAvancar(page);

      const cursoDropdown = page.getByLabel(/1ª opção de curso/i).or(
        page.getByLabel(/curso/i)
      );
      await cursoDropdown.focus();
      await page.keyboard.press('Enter');

      const opcoes = page.getByRole('option').or(page.getByRole('listbox'));
      await expect(opcoes.first()).toBeVisible();
    });

    test('K12: Dropdown fecha com Escape', async ({ page }) => {
      await preencherDadosPessoaisEAvancar(page);

      const cursoDropdown = page.getByLabel(/1ª opção de curso/i).or(
        page.getByLabel(/curso/i)
      );
      await cursoDropdown.focus();
      await page.keyboard.press('Enter');

      // Aguardar listbox abrir
      const listbox = page.getByRole('listbox');
      await expect(listbox).toBeVisible();

      await page.keyboard.press('Escape');
      await expect(listbox).toBeHidden();
    });

    test('K13: Dialog abre e recebe focus', async ({ page }) => {
      await preencherDadosPessoaisEAvancar(page);
      await preencherModalidadeEAvancar(page);

      await page
        .getByRole('button', { name: /confirmar inscrição/i })
        .click();

      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();

      // O focus deve estar dentro do dialog
      const focusedElement = page.locator(':focus');
      await expect(dialog.or(dialog.locator(':focus'))).toBeVisible();

      // Verificar que algum elemento dentro do dialog está focado
      const focusInsideDialog = await page.evaluate(() => {
        const dialog = document.querySelector('[role="dialog"]');
        const focused = document.activeElement;
        return dialog?.contains(focused) ?? false;
      });
      expect(focusInsideDialog).toBe(true);
    });

    test('K14: Escape fecha dialog', async ({ page }) => {
      await preencherDadosPessoaisEAvancar(page);
      await preencherModalidadeEAvancar(page);

      await page
        .getByRole('button', { name: /confirmar inscrição/i })
        .click();

      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();

      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
    });

    test('K15: Focus ring visivel em inputs focados', async ({ page }) => {
      const cpfInput = page.getByLabel(/cpf/i);
      await cpfInput.focus();

      const outlineWidth = await cpfInput.evaluate((el) => {
        return window.getComputedStyle(el).outlineWidth;
      });

      expect(parseFloat(outlineWidth)).toBeGreaterThanOrEqual(2);
    });

    test('K16: Focus ring visivel em botoes focados', async ({ page }) => {
      const botao = page.getByRole('button', { name: /próximo/i });
      await botao.focus();

      const outlineWidth = await botao.evaluate((el) => {
        return window.getComputedStyle(el).outlineWidth;
      });

      expect(parseFloat(outlineWidth)).toBeGreaterThanOrEqual(2);
    });

    test('K17: Todos elementos interativos são acessiveis via teclado', async ({
      page,
    }) => {
      // Verificar que todos os elementos interativos têm tabindex >= 0
      // e não estão com tabindex negativo
      const elementosInacessiveis = await page.evaluate(() => {
        const interativos = document.querySelectorAll(
          'button, input, select, textarea, a[href], [role="tab"], [role="radio"], [role="checkbox"]'
        );
        const inacessiveis: string[] = [];

        interativos.forEach((el) => {
          const tabIndex = (el as HTMLElement).tabIndex;
          const isDisabled = (el as HTMLButtonElement).disabled;
          const isHidden =
            window.getComputedStyle(el).display === 'none' ||
            window.getComputedStyle(el).visibility === 'hidden';

          if (tabIndex < 0 && !isDisabled && !isHidden) {
            inacessiveis.push(
              `${el.tagName}${el.id ? '#' + el.id : ''}${
                (el as HTMLElement).className
                  ? '.' + (el as HTMLElement).className.split(' ')[0]
                  : ''
              }`
            );
          }
        });

        return inacessiveis;
      });

      expect(
        elementosInacessiveis,
        `Elementos inacessíveis via teclado: ${elementosInacessiveis.join(', ')}`
      ).toHaveLength(0);
    });
  }
);
