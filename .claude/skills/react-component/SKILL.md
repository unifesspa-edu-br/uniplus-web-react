---
name: react-component
description: Criar componente React 19 com TypeScript strict, acessibilidade Gov.br DS, testes unitários e conformidade com padrões UniPlus.
argument-hint: "<nome-do-componente> [--feature=inscricao] [--app=poc-primereact|poc-shadcn]"
---

# /react-component — Criar componente React UniPlus

## Objetivo

Gerar um componente React 19 completo seguindo todos os padrões obrigatórios do projeto UniPlus: TypeScript strict, acessibilidade WCAG 2.1 AA, tokens Gov.br DS e testes unitários.

## Pré-requisitos

- Workspace Nx React configurado (`nx.json` existe)
- App ou lib de destino existente
- Issue aberta no GitHub vinculada ao trabalho

## Pipeline

### Fase 1 — Análise do pedido

1. Identificar o **nome** do componente (argumento obrigatório)
2. Identificar a **app** de destino (`poc-primereact` ou `poc-shadcn`) ou lib (`shared-govbr`)
3. Identificar a **feature** associada (se aplicável)
4. Verificar se já existe um componente similar (evitar duplicação)

### Fase 2 — Determinar tipo de componente

| Tipo | Onde vive | Exemplo |
|---|---|---|
| Feature component | `apps/{app}/src/app/features/{feature}/` | `inscricao-form.tsx` |
| Subcomponent | `apps/{app}/src/app/features/{feature}/components/` | `dados-pessoais-tab.tsx` |
| Layout component | `apps/{app}/src/app/layout/` | `govbr-header.tsx` |
| Shared component | `libs/shared-govbr/src/components/` | `cpf-input.tsx` |
| Hook | `apps/{app}/src/app/features/{feature}/hooks/` ou `libs/shared-govbr/src/hooks/` | `use-inscricao-form.ts` |

### Fase 3 — Gerar arquivos

Para cada componente, criar:

1. **Componente** (`nome-do-componente.tsx`):
   - Function component com named export
   - Props interface com `readonly`
   - ARIA attributes para acessibilidade
   - Focus ring Gov.br DS via classe `focus-govbr`
   - Sem `any`, sem `export default`

2. **Teste unitário** (`nome-do-componente.spec.tsx`):
   - Pelo menos 3 cenários: renderização, interação, acessibilidade
   - Usar `@testing-library/react` e `userEvent`
   - Testar keyboard navigation se interativo

3. **Schema Zod** (se for formulário): `nome-schema.ts`
4. **Hook customizado** (se tiver lógica reutilizável): `use-nome.ts`

### Fase 4 — Template do componente

```tsx
// {nome-do-componente}.tsx

interface {NomeComponente}Props {
  readonly prop1: string;
  readonly onAction: (value: string) => void;
}

export function {NomeComponente}({ prop1, onAction }: {NomeComponente}Props) {
  // 1. Hooks
  // 2. Derived state
  // 3. Event handlers
  // 4. Early returns
  // 5. JSX

  return (
    <section aria-label="...">
      {/* Conteúdo com ARIA, focus-govbr, semântica HTML */}
    </section>
  );
}
```

### Fase 5 — Template do teste

```tsx
// {nome-do-componente}.spec.tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { {NomeComponente} } from './{nome-do-componente}';

describe('{NomeComponente}', () => {
  it('deve renderizar corretamente', () => {
    render(<{NomeComponente} prop1="valor" onAction={vi.fn()} />);
    expect(screen.getByText('valor')).toBeInTheDocument();
  });

  it('deve chamar onAction ao interagir', async () => {
    const onAction = vi.fn();
    const user = userEvent.setup();
    render(<{NomeComponente} prop1="valor" onAction={onAction} />);

    await user.click(screen.getByRole('button'));
    expect(onAction).toHaveBeenCalledWith('valor');
  });

  it('deve ser acessível por teclado', async () => {
    const user = userEvent.setup();
    render(<{NomeComponente} prop1="valor" onAction={vi.fn()} />);

    await user.tab();
    expect(screen.getByRole('button')).toHaveFocus();
  });
});
```

### Fase 6 — Exportar da lib (se shared)

Se o componente estiver em `libs/shared-govbr/`, adicionar export em `libs/shared-govbr/src/index.ts`.

### Fase 7 — Validação

```bash
npx nx lint {app-ou-lib}
npx nx test {app-ou-lib}
```

## Regras

- **Consultar `/enforce-react-standards`** antes de gerar o componente
- **NUNCA** gerar componente sem props interface tipada
- **NUNCA** usar `export default`
- **SEMPRE** incluir ARIA attributes em elementos interativos
- **SEMPRE** incluir classe `focus-govbr` em elementos focáveis
- **SEMPRE** gerar arquivo de teste junto com o componente
- **Strings user-facing** em pt-BR
- **Arquivo de teste** obrigatório — componente sem teste não é considerado pronto

## Variações por lib de componentes

### Para PrimeReact (poc-primereact)

- Importar componentes de `primereact/{componente}`
- Usar PassThrough API para tokens Gov.br DS
- Consultar MCP `@primeng/mcp` para APIs (PrimeReact é similar)

### Para shadcn/ui (poc-shadcn)

- Componentes já copiados em `src/components/ui/`
- Customizar diretamente o JSX/CSS (sem PassThrough)
- Radix primitives fornecem acessibilidade built-in
- Consultar MCP `shadcn` para documentação e exemplos
