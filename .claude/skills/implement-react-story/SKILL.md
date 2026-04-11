---
name: implement-react-story
description: Executar autonomamente TODAS as tasks de uma Story React sem parar para confirmação. Implementa código, compila, testa e faz checkpoint para cada task. Agente em loop com até 3 retentativas por falha.
argument-hint: "<issue-number ou título da story>"
---

# /implement-react-story — Implementar Story React (agente autônomo)

## Objetivo

Executar todas as tasks de uma Story do projeto React UniPlus de forma autônoma, sem parar para confirmação entre tasks. Cada task passa por implementação → compilação → testes → checkpoint.

## Pré-requisitos

1. Issue aberta no GitHub (`unifesspa-edu-br/uniplus-web-react`) com tasks listadas
2. Branch criada a partir de `main`: `poc/{issue-number}-{slug}`
3. Workspace Nx React funcional (`nx build` passa)
4. Ler o `CLAUDE.md` do repositório antes de iniciar

## Pipeline

### Fase 0 — Preparação

1. **Ler a issue** no GitHub (`gh issue view {number}`)
2. **Listar tasks** da issue (checkbox list no body)
3. **Ler `/enforce-react-standards`** para internalizar padrões
4. **Ler `docs/guia-desenvolvimento-react.md`** para padrões de código
5. **Verificar branch** — deve estar em `poc/{N}-*`, nunca em `main`
6. **Verificar build** — `npx nx build {app}` deve passar

### Fase 1 — Loop de tasks

Para cada task na issue:

#### 1.1 — Implementar

- Criar/modificar arquivos conforme a task
- Seguir padrões de `/enforce-react-standards`:
  - TypeScript strict (zero `any`)
  - Named exports (nunca `export default`)
  - Function components com props interface
  - ARIA attributes obrigatórios
  - Focus ring Gov.br DS
  - PII masking (LGPD)
- Seguir padrões de `docs/guia-desenvolvimento-react.md`:
  - Schema-first com Zod
  - React Hook Form para formulários
  - TanStack Query para data fetching
  - Colocation de arquivos por feature

#### 1.2 — Compilar

```bash
npx nx build {app} 2>&1
```

Se falhar:
- Ler o erro
- Corrigir
- Recompilar
- **Máximo 3 tentativas** — se falhar 3 vezes, reportar e seguir para próxima task

#### 1.3 — Testar

```bash
# Testes unitários
npx nx test {app} 2>&1

# Lint
npx nx lint {app} 2>&1
```

Se testes falharem:
- Ler o erro
- Corrigir testes ou código
- Re-executar
- **Máximo 3 tentativas**

#### 1.4 — Checkpoint

Após cada task concluída:

```bash
git add {arquivos-modificados}
git commit -m "feat({scope}): {descrição da task em pt-BR}"
```

**Reportar ao usuário:**

```
✅ Task N/M: {título da task}
   Arquivos: {lista de arquivos}
   Build: ✅ | Testes: ✅ (N passando) | Lint: ✅
   Commit: {hash curto}
```

### Fase 2 — Testes E2E (após todas as tasks)

```bash
npx nx e2e {app}-e2e 2>&1
```

Se E2E falhar:
- Analisar screenshots/traces do Playwright
- Corrigir
- Re-executar
- **Máximo 3 tentativas**

### Fase 3 — Relatório final da Story

```markdown
## Story #{issue-number}: {título}

### Tasks executadas
| # | Task | Status | Commit |
|---|------|--------|--------|
| 1 | ... | ✅/❌ | abc1234 |
| 2 | ... | ✅/❌ | def5678 |

### Métricas
- Build: ✅ produção
- Testes unitários: N passando, M falhando
- Testes E2E: N passando, M falhando
- Lint: N warnings, M erros
- Bundle size: NkB initial (NkB gzipped)

### Próximos passos
- [ ] Push para remote (aguardando confirmação)
- [ ] Criar PR vinculando issue #{issue-number}
```

## Regras

- **NUNCA implementar sem issue vinculada** no GitHub
- **NUNCA commitar na `main`** — sempre em branch `poc/{N}-*`
- **NUNCA adicionar `Co-Authored-By`**
- **NUNCA usar `--no-verify`** para pular hooks
- **NUNCA pular testes** — se testes falham, corrigir ou reportar
- **Conventional commits** em pt-BR: `feat(poc-primereact): ...`
- **Máximo 3 retentativas** por falha de build/teste — após 3, reportar ao usuário
- **Checkpoint após cada task** — commit intermediário para rastreabilidade
- **Ler os padrões** (`/enforce-react-standards` e guia) antes de cada task

## Tratamento de erros

| Situação | Ação |
|---|---|
| Build falha | Ler erro, corrigir, rebuild (max 3x) |
| Teste unitário falha | Ler erro, corrigir código ou teste (max 3x) |
| E2E falha | Analisar screenshot/trace, corrigir (max 3x) |
| Lint erro | Corrigir imediatamente (nunca `eslint-disable` sem justificativa) |
| Dependência faltando | `npm install` e adicionar ao package.json |
| Conflito de merge | Parar e reportar ao usuário |
| Issue sem tasks | Parar e pedir para o usuário detalhar a issue |

## Variações por PoC

### PrimeReact

- Usar MCP `@primeng/mcp` para consultar APIs dos componentes
- PassThrough API para customização Gov.br DS
- Importar de `primereact/{componente}`

### shadcn/ui

- Usar MCP `shadcn` para consultar documentação
- Componentes copiados em `src/components/ui/`
- Customizar diretamente o JSX (sem API intermediária)
- Radix primitives para acessibilidade
