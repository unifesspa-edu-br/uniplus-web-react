# CLAUDE.md — uniplus-web-react

## Visão geral

Repositório de **avaliação de React 19** como alternativa ao Angular 21 para o frontend do Sistema Unificado CEPS (UniPlus) da Unifesspa. Contém PoCs independentes que replicam o mesmo fluxo de inscrição das PoCs Angular para comparação direta.

**Este repositório NÃO é o frontend de produção** — é um espaço de experimentação controlada. O frontend Angular de produção está em [uniplus-web](https://github.com/unifesspa-edu-br/uniplus-web).

## Organização e repositórios relacionados

- **Organização:** [unifesspa-edu-br](https://github.com/unifesspa-edu-br)
- **Este repositório:** `uniplus-web-react` — PoCs React 19
- **Frontend Angular:** `uniplus-web` — produção
- **Backend:** `uniplus-api` — .NET 10
- **Documentação:** `uniplus-docs` — especificações, ADRs, stories

## Stack

- **React** 19 + **TypeScript** 5.9 strict
- **Nx** 22.x (monorepo, caching, affected builds)
- **Vite** (bundler, HMR, build de produção)
- **Tailwind CSS** 4 (novo engine CSS, `@theme` inline)
- **React Router** 7 (file-based ou config-based routing)
- **React Hook Form** + **Zod** (formulários + validação de schemas)
- **TanStack Query** (data fetching, cache, mutations)
- **Playwright** (testes E2E, cross-browser, acessibilidade)
- **Vitest** (testes unitários, coverage, mocking)
- **@govbr-ds/core** (tokens oficiais do Design System do Governo Federal)

### Libs específicas por PoC

| PoC | Lib de componentes | Abordagem |
|---|---|---|
| poc-primereact | PrimeReact 10+ | Enterprise — unstyled + PassThrough API |
| poc-shadcn | shadcn/ui + Radix UI | Copy-paste — componentes locais, headless primitives |

## Estrutura do workspace

```
apps/
  poc-primereact/       → PoC com PrimeReact (porta 4240)
  poc-primereact-e2e/   → Testes E2E Playwright
  poc-shadcn/           → PoC com shadcn/ui (porta 4250)
  poc-shadcn-e2e/       → Testes E2E Playwright

libs/
  shared-govbr/         → Tokens Gov.br DS, header/footer, utils compartilhados entre PoCs
```

## Path aliases

- `@uniplus-react/shared-govbr` → `libs/shared-govbr/src/index.ts`

## Padrões obrigatórios de componentes React

### Estrutura de componentes

```tsx
// Arquivo: feature-name.tsx
// Um componente por arquivo, nome do arquivo = nome do componente em kebab-case

interface FeatureNameProps {
  readonly label: string;        // Props sempre tipadas, readonly quando possível
  readonly onSubmit: (data: FormData) => void;
}

export function FeatureName({ label, onSubmit }: FeatureNameProps) {
  // 1. Hooks no topo (useState, useEffect, useForm, useQuery, etc.)
  // 2. Derived state / computed values
  // 3. Event handlers
  // 4. Early returns (loading, error)
  // 5. JSX

  return (
    <section aria-label={label}>
      {/* JSX aqui */}
    </section>
  );
}
```

### Regras de componentes

- **Sempre** function components (nunca class components)
- **Sempre** TypeScript strict — nunca `any`, nunca `as` sem justificativa
- **Sempre** named exports (nunca `export default`)
- **Sempre** props tipadas com `interface` (não `type` para props)
- **Sempre** `readonly` em props que não são callbacks
- **Sempre** semantic HTML + ARIA attributes em componentes interativos
- **Nunca** `useEffect` para derivar estado — usar `useMemo` ou computed values
- **Nunca** estado global quando estado local resolve
- **Nunca** `index.tsx` como componente — usar nome descritivo

### Hooks customizados

```tsx
// hooks/use-cpf-validation.ts
export function useCpfValidation(cpf: string) {
  // Hooks customizados começam com "use"
  // Encapsulam lógica reutilizável
  // Retornam objeto nomeado (não array)
  return { isValid, formatted, masked };
}
```

### Formulários (React Hook Form + Zod)

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const inscricaoSchema = z.object({
  cpf: z.string().refine(isValidCpf, 'CPF inválido'),
  nome: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  email: z.string().email('Email inválido'),
});

type InscricaoForm = z.infer<typeof inscricaoSchema>;

export function InscricaoFormulario() {
  const { register, handleSubmit, formState: { errors } } = useForm<InscricaoForm>({
    resolver: zodResolver(inscricaoSchema),
  });
  // ...
}
```

### Data fetching (TanStack Query)

```tsx
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Queries são funções puras — fácil de testar
export function useEditais() {
  return useQuery({
    queryKey: ['editais'],
    queryFn: () => fetchEditais(),
  });
}

// Mutations invalidam cache automaticamente
export function useCriarInscricao() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: criarInscricao,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['inscricoes'] }),
  });
}
```

## Conformidade Gov.br Design System

### Tokens obrigatórios

Todos os tokens devem vir do CSS oficial em `@govbr-ds/core/dist/components/<nome>/<nome>.css`. **Nunca inventar valores.**

| Token | Valor | Variável |
|---|---|---|
| Focus ring cor | `#c2850c` (gold) | `--focus` |
| Focus ring estilo | `dashed` | `--focus-style` |
| Focus ring largura | `4px` | `--focus-width` |
| Focus ring offset | `4px` | `--focus-offset` |
| Botão font-size | `16.8px` | `--font-size-scale-up-01` |
| Botão font-weight | `600` | `--font-weight-semi-bold` |
| Botão height | `40px` | — |
| Botão radius | `100em` | — |
| Tab font-size | `20.16px` | `--font-size-scale-up-02` |
| Tab underline | `4px solid` | — |

### Focus ring

O focus ring `4px dashed #c2850c` é **requisito legal** (Decreto 9.756/2019). Deve funcionar em todos os elementos interativos. Se `outline-color` não funcionar (bug conhecido do Tailwind v4), usar pseudo-element `::before` ou overlay JS.

### Acessibilidade (e-MAG 3.1 + WCAG 2.1 AA)

- **Navegação por teclado:** Tab, Shift+Tab, setas direcionais, Esc, Enter/Space
- **Screen reader:** ARIA labels, roles, live regions
- **Contraste:** mínimo 4.5:1 para texto, 3:1 para elementos gráficos
- **Focus visível:** nunca remover `outline` sem alternativa acessível
- **Lighthouse Accessibility:** meta ≥95, ideal 100

## Protocolo de testes das PoCs

Cada PoC deve implementar:

| Categoria | Quantidade | Descrição |
|---|---|---|
| Funcionais (F01-F15) | 15 | Fluxo de inscrição completo |
| Design tokens (T1-T8) | 56 | Valores Gov.br DS oficiais |
| Keyboard a11y (K01-K17) | 17 | Navegação por teclado |
| Screenshots referência | 12 | Capturas Gov.br DS |
| **Total E2E** | **100** | Meta Playwright |
| Unit specs | ≥3 | Vitest — form, select, dialog |

## Comandos úteis

```bash
# Servir PoCs
npx nx serve poc-primereact       # porta 4240
npx nx serve poc-shadcn           # porta 4250

# Build
npx nx build poc-primereact
npx nx build poc-shadcn

# Testes unitários
npx nx test poc-primereact
npx nx test poc-shadcn

# Testes E2E
npx nx e2e poc-primereact-e2e
npx nx e2e poc-shadcn-e2e

# Lint
npx nx lint poc-primereact
npx nx lint poc-shadcn

# Todos os targets
npx nx run-many --target=build --all
npx nx run-many --target=test --all
npx nx run-many --target=lint --all

# Grafo de dependências
npx nx graph
```

## Localização do repositório

**REGRA ABSOLUTA:** este repositório deve estar clonado em `repositories/uniplus-web-react/` dentro do diretório de trabalho do projeto. NUNCA clonar ou criar cópias fora de `repositories/`.

## Git conventions

- **Conventional commits em pt-BR:** `feat(poc-primereact): implementar formulário de inscrição`
- **Branch naming:** `poc/{issue-number}-{slug}` (ex.: `poc/2-react-primereact-govbr-ds`)
- **Nunca commitar na main** — sempre criar branch a partir de issue
- **Nunca usar `--no-verify`** — corrigir hooks, não pular
- **Nunca adicionar `Co-Authored-By`**

## Regras críticas

- **LGPD:** CPF mascarado em logs (`***.***.***-XX`), nunca logar dados sensíveis
- **Soft delete:** nunca deletar registros fisicamente — manter audit trail
- **Acessibilidade:** ARIA obrigatório, WCAG 2.1 AA, e-MAG 3.1
- **Gov.br DS:** tokens oficiais, focus ring `4px dashed #c2850c`
- **Zero warnings:** corrigir o código, não suprimir diagnósticos
- **Strings user-facing:** sempre em pt-BR
- **Termos técnicos:** mantidos em inglês sem tradução (hook, component, state, props, query)

## Referências

- Feature: [unifesspa-edu-br/uniplus-web-react#1](https://github.com/unifesspa-edu-br/uniplus-web-react/issues/1)
- US 1 PrimeReact: [unifesspa-edu-br/uniplus-web-react#2](https://github.com/unifesspa-edu-br/uniplus-web-react/issues/2)
- US 2 shadcn/ui: [unifesspa-edu-br/uniplus-web-react#3](https://github.com/unifesspa-edu-br/uniplus-web-react/issues/3)
- ADR-006 (stack frontend): `uniplus-docs/docs/adrs/ADR-006`
- ADR-017 (Zone.js): `uniplus-docs/docs/adrs/ADR-017`
- ADR-018 (Gov.br DS — em aberto): [unifesspa-edu-br/uniplus-docs#6](https://github.com/unifesspa-edu-br/uniplus-docs/issues/6)
- PoCs Angular: uniplus-web#17 (Spartan), #18 (Zard), #19 (PrimeNG)
- Guia de desenvolvimento: `docs/guia-desenvolvimento-react.md`


<!-- nx configuration start-->
<!-- Leave the start & end comments to automatically receive updates. -->

## General Guidelines for working with Nx

- For navigating/exploring the workspace, invoke the `nx-workspace` skill first - it has patterns for querying projects, targets, and dependencies
- When running tasks (for example build, lint, test, e2e, etc.), always prefer running the task through `nx` (i.e. `nx run`, `nx run-many`, `nx affected`) instead of using the underlying tooling directly
- Prefix nx commands with the workspace's package manager (e.g., `pnpm nx build`, `npm exec nx test`) - avoids using globally installed CLI
- You have access to the Nx MCP server and its tools, use them to help the user
- For Nx plugin best practices, check `node_modules/@nx/<plugin>/PLUGIN.md`. Not all plugins have this file - proceed without it if unavailable.
- NEVER guess CLI flags - always check nx_docs or `--help` first when unsure

## Scaffolding & Generators

- For scaffolding tasks (creating apps, libs, project structure, setup), ALWAYS invoke the `nx-generate` skill FIRST before exploring or calling MCP tools

## When to use nx_docs

- USE for: advanced config options, unfamiliar flags, migration guides, plugin configuration, edge cases
- DON'T USE for: basic generator syntax (`nx g @nx/react:app`), standard commands, things you already know
- The `nx-generate` skill handles generator discovery internally - don't call nx_docs just to look up generator syntax


<!-- nx configuration end-->