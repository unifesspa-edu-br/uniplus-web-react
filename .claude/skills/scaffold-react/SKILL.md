---
name: scaffold-react
description: Gera a estrutura completa do Nx workspace React 19 para o repositório uniplus-web-react, incluindo aplicações PoC, biblioteca compartilhada Gov.br DS, testes E2E, Docker e configurações.
argument-hint: "[nome-do-app] (opcional — scaffold completo se omitido)"
---

# /scaffold-react — Scaffold do workspace React UniPlus

## Objetivo

Criar a estrutura completa do workspace Nx com React 19 no repositório `uniplus-web-react`, com configuração pronta para as PoCs de avaliação (PrimeReact e shadcn/ui).

## Pré-requisitos

```bash
node --version     # Deve ser 22.x LTS
npm --version      # Deve ser 10.x+
npx nx --version   # Nx CLI disponível (ou será instalado)
gh auth status     # Autenticado no GitHub
```

O repositório deve estar clonado em `repositories/uniplus-web-react/`.

## Pipeline

### Fase 0 — Verificação

1. Verificar que está no diretório correto (`repositories/uniplus-web-react/`)
2. Verificar que o repositório é `unifesspa-edu-br/uniplus-web-react`
3. Verificar Node 22.x, npm disponível

### Fase 1 — Criar Nx workspace

```bash
npx create-nx-workspace@latest uniplus-web-react \
  --preset=react-standalone \
  --framework=none \
  --bundler=vite \
  --style=css \
  --e2eTestRunner=playwright \
  --nxCloud=skip
```

Se o workspace já existir (já tem `nx.json`), pular para Fase 2.

Após criação:
- Configurar `tsconfig.base.json` com strict mode, `jsx: "react-jsx"`, target ES2022
- Configurar ESLint flat config com module boundaries
- Configurar Prettier (`.prettierrc` — singleQuote, trailingComma: all, printWidth: 100)
- Configurar `.gitignore`

### Fase 2 — Instalar dependências compartilhadas

```bash
# Core React
npm install react@19 react-dom@19 react-router@7

# Formulários e validação
npm install react-hook-form @hookform/resolvers zod

# Data fetching
npm install @tanstack/react-query

# Estilização
npm install -D tailwindcss@4 @tailwindcss/vite@4
npm install -D @govbr-ds/core
npm install clsx

# Testes
npm install -D vitest @vitest/coverage-v8 @testing-library/react @testing-library/user-event jsdom
npm install -D @playwright/test
```

### Fase 3 — Gerar apps PoC

Para cada PoC, gerar app React via Nx:

```bash
# PoC PrimeReact
npx nx g @nx/react:application poc-primereact --directory=apps/poc-primereact --routing --e2eTestRunner=playwright --unitTestRunner=vitest --style=css

# PoC shadcn/ui
npx nx g @nx/react:application poc-shadcn --directory=apps/poc-shadcn --routing --e2eTestRunner=playwright --unitTestRunner=vitest --style=css
```

Configurar portas no `project.json` de cada app:
- `poc-primereact`: porta 4240
- `poc-shadcn`: porta 4250

### Fase 4 — Criar lib shared-govbr

```bash
npx nx g @nx/react:library shared-govbr --directory=libs/shared-govbr --unitTestRunner=vitest --style=css
```

Estrutura da lib:

```
libs/shared-govbr/src/
├── index.ts                    → Public API
├── components/
│   ├── govbr-header.tsx        → Header Gov.br com 2 barras
│   ├── govbr-footer.tsx        → Footer Gov.br
│   └── app-layout.tsx          → Layout wrapper
├── styles/
│   └── govbr-tokens.css        → Tokens Gov.br DS para Tailwind @theme
├── utils/
│   ├── cpf.ts                  → isValidCpf, formatCpf, maskCpf
│   ├── date.ts                 → formatDateBr, parseDate
│   └── pii.ts                  → maskCpf para logs (LGPD)
└── types/
    ├── inscricao.ts            → InscricaoFormData, Candidato
    └── cota.ts                 → ModalidadeConcorrencia, OpcaoCurso
```

### Fase 5 — Configurar Tailwind CSS 4

Em cada app, criar `src/styles/global.css`:

```css
@import 'tailwindcss';
@import '@uniplus-react/shared-govbr/styles/govbr-tokens.css';
```

### Fase 6 — Configurar path aliases

Em `tsconfig.base.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@uniplus-react/shared-govbr": ["libs/shared-govbr/src/index.ts"]
    }
  }
}
```

### Fase 7 — Configurar ESLint module boundaries

```javascript
// eslint.config.mjs
{
  rules: {
    '@nx/enforce-module-boundaries': ['error', {
      depConstraints: [
        { sourceTag: 'scope:poc-primereact', onlyDependOnLibsWithTags: ['scope:shared'] },
        { sourceTag: 'scope:poc-shadcn', onlyDependOnLibsWithTags: ['scope:shared'] },
        { sourceTag: 'scope:shared', onlyDependOnLibsWithTags: ['scope:shared'] },
      ],
    }],
  },
}
```

### Fase 8 — Configurar CI

Criar `.github/workflows/ci.yml` com:
- Trigger: push to main, pull_request
- Node 22, npm ci
- `nx run-many -t lint test build`
- Playwright install + E2E

### Fase 9 — Validação

```bash
npx nx serve poc-primereact    # Deve abrir na porta 4240
npx nx serve poc-shadcn        # Deve abrir na porta 4250
npx nx lint --all              # Zero erros
npx nx test --all              # Testes iniciais passando
npx nx build --all             # Build de produção
```

### Fase 10 — Commit

```bash
git add .
git commit -m "feat(scaffold): criar workspace Nx React com 2 apps PoC e lib shared-govbr"
```

## Regras

- **NUNCA** modificar o repositório `uniplus-web` — este scaffold é exclusivamente para `uniplus-web-react`
- **NUNCA** adicionar `Co-Authored-By` em commits
- **TypeScript strict** obrigatório — `noImplicitAny`, `strictNullChecks`, `noUnusedLocals`
- **Conventional commits** em pt-BR: `feat(scaffold): ...`
- Todas as strings user-facing em pt-BR
- Path alias `@uniplus-react/shared-govbr` (não `@uniplus/` para evitar conflito com workspace Angular)
