# Guia de desenvolvimento React moderno — UniPlus Web React

> Guia de referência para desenvolvimento React 19 escalável, seguro, limpo e manutenível no contexto do Sistema Unificado CEPS da Unifesspa.

---

## 1. Princípios fundamentais

### 1.1 Composição sobre herança

React é baseado em composição. Nunca usar class components ou padrões de herança. Componentes são funções que recebem props e retornam JSX.

```tsx
// Correto: composição
function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-semibold">{label}</label>
      {children}
    </div>
  );
}

// Uso: compor componentes
<FormField label="CPF">
  <CpfInput value={cpf} onChange={setCpf} />
</FormField>
```

### 1.2 Imutabilidade

Nunca mutar estado diretamente. Sempre criar novas referências.

```tsx
// Correto
setItems(prev => [...prev, newItem]);
setUser(prev => ({ ...prev, nome: 'Novo nome' }));

// Incorreto — NUNCA FAZER
items.push(newItem);
user.nome = 'Novo nome';
```

### 1.3 Colocation

Manter arquivos relacionados próximos. Preferir organização por feature, não por tipo.

```
features/inscricao/
├── inscricao-form.tsx          → Componente principal
├── inscricao-form.spec.tsx     → Testes unitários
├── inscricao-schema.ts         → Schema Zod de validação
├── inscricao-types.ts          → Tipos específicos da feature
├── hooks/
│   ├── use-inscricao-form.ts   → Hook de lógica do formulário
│   └── use-inscricao-query.ts  → Hook de data fetching
└── components/
    ├── dados-pessoais-tab.tsx  → Subcomponente do tab 1
    ├── modalidade-tab.tsx      → Subcomponente do tab 2
    └── revisao-tab.tsx         → Subcomponente do tab 3
```

### 1.4 Single Responsibility

Um componente faz uma coisa. Se ele precisa de mais de 200 linhas, provavelmente deve ser decomposto.

---

## 2. Arquitetura de aplicação

### 2.1 Estrutura de um app Nx React

```
apps/poc-primereact/
├── src/
│   ├── app/
│   │   ├── app.tsx                → Root component
│   │   ├── app.routes.tsx         → Definição de rotas (lazy loading)
│   │   ├── providers.tsx          → Providers da aplicação (QueryClient, Router, etc.)
│   │   ├── features/              → Features por domínio (lazy loaded)
│   │   │   ├── inscricao/         → Feature de inscrição
│   │   │   └── dashboard/         → Feature de dashboard
│   │   ├── layout/                → Layout components (header, footer, sidebar)
│   │   │   ├── app-layout.tsx
│   │   │   └── govbr-header.tsx
│   │   └── hooks/                 → Hooks globais da app
│   ├── assets/                    → Arquivos estáticos
│   ├── styles/                    → Estilos globais
│   │   └── global.css             → Tailwind + tokens Gov.br DS
│   ├── main.tsx                   → Entry point
│   └── test-setup.ts              → Configuração Vitest
├── project.json                   → Configuração Nx
├── tsconfig.app.json
├── tsconfig.spec.json
└── vite.config.ts
```

### 2.2 Camadas de responsabilidade

```
┌──────────────────────────────────────────────────────┐
│  UI Components (apresentação)                        │
│  - Recebem dados via props                           │
│  - Emitem eventos via callbacks                      │
│  - Zero lógica de negócio                            │
├──────────────────────────────────────────────────────┤
│  Features (orquestração)                             │
│  - Conectam hooks a componentes                      │
│  - Gerenciam estado local da feature                 │
│  - Lazy loaded via React Router                      │
├──────────────────────────────────────────────────────┤
│  Hooks customizados (lógica)                         │
│  - Encapsulam lógica reutilizável                    │
│  - useQuery/useMutation para API                     │
│  - useForm para formulários                          │
│  - Testáveis isoladamente                            │
├──────────────────────────────────────────────────────┤
│  Schemas & Types (contratos)                         │
│  - Zod schemas para validação runtime                │
│  - TypeScript types inferidos dos schemas            │
│  - DTOs compartilhados na lib shared-govbr           │
├──────────────────────────────────────────────────────┤
│  API Layer (comunicação)                             │
│  - Funções puras de fetch                            │
│  - Tipadas com generics                              │
│  - Interceptors via wrapper de fetch                 │
└──────────────────────────────────────────────────────┘
```

### 2.3 Lazy loading de features

```tsx
// app.routes.tsx
import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';

const InscricaoPage = lazy(() => import('./features/inscricao/inscricao-page'));
const DashboardPage = lazy(() => import('./features/dashboard/dashboard-page'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { path: 'inscricao', element: <InscricaoPage /> },
      { path: 'dashboard', element: <DashboardPage /> },
    ],
  },
]);
```

---

## 3. Gerenciamento de estado

### 3.1 Hierarquia de estado

Usar a solução mais simples que resolve o problema:

| Escopo | Solução | Quando usar |
|---|---|---|
| Componente local | `useState` / `useReducer` | Estado que não sai do componente |
| Feature (formulário) | React Hook Form | Estado de formulários com validação |
| Servidor (API) | TanStack Query | Dados que vêm do backend |
| URL | React Router (searchParams) | Filtros, paginação, aba ativa |
| App global (raro) | Context + `useReducer` | Tema, idioma, auth |

### 3.2 Evitar estado desnecessário

```tsx
// Incorreto: estado derivado duplicado
const [items, setItems] = useState<Item[]>([]);
const [filteredItems, setFilteredItems] = useState<Item[]>([]); // REDUNDANTE
const [itemCount, setItemCount] = useState(0); // REDUNDANTE

// Correto: derivar do estado fonte
const [items, setItems] = useState<Item[]>([]);
const [filter, setFilter] = useState('');
const filteredItems = useMemo(
  () => items.filter(item => item.nome.includes(filter)),
  [items, filter]
);
const itemCount = filteredItems.length; // Sem useMemo — é trivial
```

### 3.3 TanStack Query para estado do servidor

```tsx
// hooks/use-editais.ts
import { useQuery } from '@tanstack/react-query';

export function useEditais(processoId: string) {
  return useQuery({
    queryKey: ['editais', processoId],
    queryFn: () => fetchEditais(processoId),
    staleTime: 5 * 60 * 1000, // 5 minutos
    retry: 2,
  });
}

// Uso no componente
function EditaisLista({ processoId }: { processoId: string }) {
  const { data: editais, isLoading, error } = useEditais(processoId);

  if (isLoading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <ul>
      {editais.map(edital => (
        <li key={edital.id}>{edital.titulo}</li>
      ))}
    </ul>
  );
}
```

---

## 4. Formulários e validação

### 4.1 Schema-first com Zod

Definir o schema primeiro, inferir o tipo dele. O schema serve para validação runtime E tipagem estática.

```tsx
// schemas/inscricao.schema.ts
import { z } from 'zod';
import { isValidCpf } from '@uniplus-react/shared-govbr';

export const dadosPessoaisSchema = z.object({
  cpf: z.string()
    .length(11, 'CPF deve ter 11 dígitos')
    .refine(isValidCpf, 'CPF inválido'),
  nomeCompleto: z.string()
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(200, 'Nome muito longo'),
  nomeSocial: z.string().optional(),
  email: z.string().email('Email inválido'),
  dataNascimento: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data no formato AAAA-MM-DD'),
});

export const modalidadeSchema = z.object({
  modalidadeConcorrencia: z.enum([
    'AC', 'LB_PPI', 'LB_Q', 'LB_PcD', 'LB_EP',
    'LI_PPI', 'LI_Q', 'LI_PcD', 'LI_EP', 'V',
  ], { message: 'Selecione uma modalidade' }),
  opcaoCurso1: z.string().min(1, 'Selecione a 1ª opção de curso'),
  opcaoCurso2: z.string().optional(),
});

export const inscricaoSchema = dadosPessoaisSchema.merge(modalidadeSchema);

export type InscricaoFormData = z.infer<typeof inscricaoSchema>;
```

### 4.2 React Hook Form + Zod

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { inscricaoSchema, type InscricaoFormData } from './schemas/inscricao.schema';

export function useInscricaoForm() {
  const form = useForm<InscricaoFormData>({
    resolver: zodResolver(inscricaoSchema),
    mode: 'onBlur',          // Validar ao sair do campo
    defaultValues: {
      cpf: '',
      nomeCompleto: '',
      email: '',
      dataNascimento: '',
      modalidadeConcorrencia: undefined,
      opcaoCurso1: '',
    },
  });

  return form;
}
```

### 4.3 Validação acessível

Cada campo com erro deve ter `aria-invalid` e `aria-describedby` apontando para a mensagem de erro.

```tsx
function CampoTexto({ name, label, register, error }: CampoTextoProps) {
  const errorId = `${name}-error`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={name}
        {...register(name)}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className="border rounded px-3 py-2"
      />
      {error && (
        <span id={errorId} role="alert" className="text-sm text-red-600">
          {error.message}
        </span>
      )}
    </div>
  );
}
```

---

## 5. Estilização com Tailwind CSS 4

### 5.1 Configuração base

Tailwind CSS 4 usa engine CSS nativo (sem PostCSS plugin para a maioria dos casos). Configuração via `@theme` inline no CSS global.

```css
/* styles/global.css */
@import 'tailwindcss';

@theme {
  /* Cores Gov.br DS */
  --color-govbr-blue-warm-vivid-70: #1351b4;
  --color-govbr-blue-warm-vivid-80: #0c326f;
  --color-govbr-pure-0: #ffffff;
  --color-govbr-gray-2: #f8f8f8;
  --color-govbr-gray-80: #333333;
  --color-govbr-gold-vivid-20: #c2850c;
  --color-govbr-green-cool-vivid-50: #168821;
  --color-govbr-red-vivid-50: #e52207;

  /* Focus ring */
  --color-focus: var(--color-govbr-gold-vivid-20);

  /* Tipografia Gov.br */
  --font-family-base: 'Rawline', 'Raleway', sans-serif;
  --font-size-scale-up-01: 16.8px;
  --font-size-scale-up-02: 20.16px;
  --font-weight-semi-bold: 600;
  --font-weight-medium: 500;
}
```

### 5.2 Utilitários customizados para Gov.br DS

```css
/* Focus ring Gov.br DS — requisito legal */
@layer utilities {
  .focus-govbr {
    &:focus-visible {
      outline: 4px dashed var(--color-focus);
      outline-offset: 4px;
    }
  }
}
```

### 5.3 Padrão de classes CSS

Usar `clsx` ou `cn` (shadcn pattern) para classes condicionais.

```tsx
import { clsx } from 'clsx';

function Button({ variant = 'primary', disabled, children }: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={clsx(
        'rounded-full px-6 h-10 font-semibold transition-colors focus-govbr',
        variant === 'primary' && 'bg-govbr-blue-warm-vivid-70 text-white hover:bg-govbr-blue-warm-vivid-80',
        variant === 'secondary' && 'border-2 border-govbr-blue-warm-vivid-70 text-govbr-blue-warm-vivid-70',
        disabled && 'opacity-50 cursor-not-allowed',
      )}
    >
      {children}
    </button>
  );
}
```

---

## 6. Segurança

### 6.1 XSS

React escapa HTML por padrão no JSX. **Nunca** usar `dangerouslySetInnerHTML` sem sanitização.

```tsx
// Correto: React escapa automaticamente
<p>{candidato.nome}</p>

// NUNCA fazer sem sanitizar
<div dangerouslySetInnerHTML={{ __html: userInput }} /> // PERIGOSO
```

### 6.2 LGPD — Masking de PII

```tsx
// utils/pii.ts
export function maskCpf(cpf: string): string {
  // Padrão SERPRO/Gov.br: ***.***.***-XX (2 dígitos verificadores visíveis)
  const digitos = cpf.replace(/\D/g, '');
  return `***.***.***-${digitos.slice(9, 11)}`;
}

// Em logs — NUNCA logar CPF completo
console.error(`Erro na inscrição do candidato ${maskCpf(cpf)}`);
```

### 6.3 Autenticação (Keycloak)

```tsx
// Wrapper de fetch com token — NUNCA enviar token para domínios externos
const ALLOWED_DOMAINS = ['api.unifesspa.edu.br', 'localhost:5000'];

async function authenticatedFetch(url: string, options?: RequestInit) {
  const urlObj = new URL(url);
  if (!ALLOWED_DOMAINS.some(d => urlObj.host.includes(d))) {
    throw new Error(`Domínio não autorizado: ${urlObj.host}`);
  }

  const token = await getKeycloakToken();
  return fetch(url, {
    ...options,
    headers: {
      ...options?.headers,
      Authorization: `Bearer ${token}`,
    },
  });
}
```

### 6.4 Variáveis de ambiente

```tsx
// Apenas variáveis prefixadas com VITE_ são expostas ao browser
// .env.development
VITE_API_URL=http://localhost:5000/api/v1
VITE_KEYCLOAK_URL=http://localhost:8080

// NUNCA colocar secrets em variáveis VITE_*
// Secrets ficam apenas no backend
```

---

## 7. Testes

### 7.1 Testes unitários (Vitest)

```tsx
// inscricao-form.spec.tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { InscricaoForm } from './inscricao-form';

describe('InscricaoForm', () => {
  it('deve exibir erro ao submeter CPF inválido', async () => {
    const user = userEvent.setup();
    render(<InscricaoForm />);

    const cpfInput = screen.getByLabelText('CPF');
    await user.type(cpfInput, '00000000000');
    await user.tab(); // blur trigger

    expect(screen.getByRole('alert')).toHaveTextContent('CPF inválido');
  });

  it('deve mascarar CPF no formato XXX.XXX.XXX-XX', async () => {
    const user = userEvent.setup();
    render(<InscricaoForm />);

    const cpfInput = screen.getByLabelText('CPF');
    await user.type(cpfInput, '12345678901');

    expect(cpfInput).toHaveValue('123.456.789-01');
  });
});
```

### 7.2 Testes E2E (Playwright)

```typescript
// inscricao-flow.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Fluxo de inscrição', () => {
  test('F01: deve preencher dados pessoais e avançar para próxima tab', async ({ page }) => {
    await page.goto('/inscricao');

    await page.getByLabel('CPF').fill('123.456.789-09');
    await page.getByLabel('Nome completo').fill('Maria da Silva');
    await page.getByLabel('Email').fill('maria@email.com');
    await page.getByLabel('Data de nascimento').fill('1990-01-15');

    await page.getByRole('button', { name: 'Próximo' }).click();

    await expect(page.getByRole('tab', { name: 'Modalidade' })).toHaveAttribute('aria-selected', 'true');
  });
});
```

### 7.3 Testes de acessibilidade

```typescript
// keyboard-a11y.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Acessibilidade de teclado', () => {
  test('K01: Tab deve navegar entre campos do formulário em ordem', async ({ page }) => {
    await page.goto('/inscricao');

    await page.keyboard.press('Tab');
    await expect(page.getByLabel('CPF')).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(page.getByLabel('Nome completo')).toBeFocused();
  });

  test('K05: Esc deve fechar dialog de confirmação', async ({ page }) => {
    // ... navegar até dialog aberto
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });
});
```

### 7.4 Testes de design tokens Gov.br DS

```typescript
// govbr-design-tokens.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Tokens Gov.br DS', () => {
  test('T1: botão primário deve ter font-size 16.8px', async ({ page }) => {
    await page.goto('/inscricao');
    const button = page.getByRole('button', { name: 'Próximo' });
    const fontSize = await button.evaluate(el => getComputedStyle(el).fontSize);
    expect(parseFloat(fontSize)).toBeCloseTo(16.8, 0);
  });

  test('T3: focus ring deve ser 4px dashed #c2850c', async ({ page }) => {
    await page.goto('/inscricao');
    const input = page.getByLabel('CPF');
    await input.focus();

    const outline = await input.evaluate(el => {
      const style = getComputedStyle(el);
      return {
        width: style.outlineWidth,
        style: style.outlineStyle,
        color: style.outlineColor,
      };
    });

    expect(outline.width).toBe('4px');
    expect(outline.style).toBe('dashed');
    // Cor pode variar em formato — validar valor RGB
  });
});
```

---

## 8. Performance

### 8.1 Code splitting automático

React Router + `lazy()` fazem code splitting por rota automaticamente. Cada feature é um chunk separado.

### 8.2 Memoização — usar com parcimônia

```tsx
// Usar useMemo APENAS para cálculos caros (>1ms)
const classificacao = useMemo(
  () => calcularClassificacao(candidatos, formula, pesos),
  [candidatos, formula, pesos]
);

// NÃO usar useMemo para operações triviais
// Incorreto:
const fullName = useMemo(() => `${nome} ${sobrenome}`, [nome, sobrenome]);
// Correto:
const fullName = `${nome} ${sobrenome}`;
```

### 8.3 Virtualização para listas grandes

Para tabelas com mais de 100 linhas, usar virtualização.

```tsx
import { useVirtualizer } from '@tanstack/react-virtual';

function TabelaCandidatos({ candidatos }: { candidatos: Candidato[] }) {
  const parentRef = useRef<HTMLDivElement>(null);
  const virtualizer = useVirtualizer({
    count: candidatos.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 48,
  });
  // ...
}
```

### 8.4 Bundle size

Monitorar bundle size em cada PoC:

```bash
npx nx build poc-primereact -- --mode production
# Verificar dist/apps/poc-primereact/assets/*.js
```

Meta: initial load < 200kB gzipped (sem lib de componentes); < 400kB com lib.

---

## 9. Padrões de código

### 9.1 Nomenclatura

| Tipo | Convenção | Exemplo |
|---|---|---|
| Componentes | PascalCase | `InscricaoForm`, `GovbrHeader` |
| Hooks | camelCase com `use` prefix | `useInscricaoForm`, `useEditais` |
| Utilitários | camelCase | `formatCpf`, `maskCpf`, `isValidCpf` |
| Schemas | camelCase com `Schema` suffix | `inscricaoSchema`, `dadosPessoaisSchema` |
| Types/Interfaces | PascalCase | `InscricaoFormData`, `CandidatoProps` |
| Arquivos | kebab-case | `inscricao-form.tsx`, `use-cpf-validation.ts` |
| Constantes | UPPER_SNAKE_CASE | `MAX_FILE_SIZE`, `ALLOWED_MIME_TYPES` |
| CSS classes | kebab-case (Tailwind) | `bg-govbr-blue-warm-vivid-70` |

### 9.2 Imports

Ordem de imports (ESLint faz enforce automático):

```tsx
// 1. React e libs do framework
import { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';

// 2. Libs de terceiros
import { z } from 'zod';
import { clsx } from 'clsx';

// 3. Libs internas do monorepo (@uniplus-react/*)
import { maskCpf, GovbrHeader } from '@uniplus-react/shared-govbr';

// 4. Imports relativos da mesma feature
import { useInscricaoForm } from './hooks/use-inscricao-form';
import { DadosPessoaisTab } from './components/dados-pessoais-tab';
```

### 9.3 Error boundaries

```tsx
// components/error-boundary.tsx
import { Component, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  readonly fallback: ReactNode;
  readonly children: ReactNode;
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}
```

---

## 10. Checklist de qualidade

Antes de considerar um componente ou feature pronto:

- [ ] TypeScript strict sem `any` ou `as` não justificado
- [ ] Props tipadas com `interface`, `readonly` onde aplicável
- [ ] Acessibilidade: ARIA labels, roles, keyboard navigation funcional
- [ ] Focus ring Gov.br DS: `4px dashed #c2850c`
- [ ] Strings user-facing em pt-BR
- [ ] CPF mascarado em logs (`***.***.***-XX`)
- [ ] Testes unitários para lógica de negócio (hooks, schemas)
- [ ] Testes E2E para fluxo principal
- [ ] Sem `console.log` em código de produção (apenas `console.error` ou `console.warn`)
- [ ] Bundle size verificado (sem imports desnecessários)
- [ ] Lighthouse Accessibility ≥95
