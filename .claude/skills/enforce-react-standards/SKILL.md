---
name: enforce-react-standards
description: Documento de referência com TODOS os padrões obrigatórios de engenharia React do projeto UniPlus. Consultado por skills de implementação e revisão para garantir conformidade.
argument-hint: "[numero-do-padrao] (opcional — exibe padrão específico)"
---

# /enforce-react-standards — Padrões Obrigatórios React UniPlus

## Objetivo

Define todos os padrões de engenharia obrigatórios para o frontend React do projeto UniPlus. Referência normativa para skills de implementação e revisão.

Severidades:
- **BLOQUEANTE** — Impede o merge. Deve ser corrigido.
- **ALTO** — Corrigir na mesma PR. Exceções requerem justificativa.
- **MEDIO** — Corrigir, podendo ser em PR separada.

---

## Tabela de padrões

| # | Padrão | Regra | Severidade |
|---|--------|-------|------------|
| 1 | TypeScript Strict | Zero `any`, zero `as` não justificado, strict mode | BLOQUEANTE |
| 2 | Named Exports | Nunca `export default`, sempre named exports | ALTO |
| 3 | Function Components | Nunca class components (exceto ErrorBoundary) | BLOQUEANTE |
| 4 | Props Interface | Props tipadas com `interface`, `readonly` em non-callbacks | ALTO |
| 5 | Schema-First | Validação via Zod schemas, types inferidos com `z.infer` | ALTO |
| 6 | PII Masking (LGPD) | CPF: `***.***.***-XX` em logs, nunca logar dados sensíveis | BLOQUEANTE |
| 7 | Acessibilidade | ARIA labels, roles, keyboard nav, focus ring Gov.br DS | BLOQUEANTE |
| 8 | Focus Ring Gov.br | `4px dashed #c2850c`, nunca remover outline sem alternativa | BLOQUEANTE |
| 9 | Tokens Oficiais | Valores Gov.br DS do CSS oficial, nunca inventar | BLOQUEANTE |
| 10 | Sem Estado Derivado | Nunca `useState` para dados computáveis de outro estado | ALTO |
| 11 | Colocation | Arquivos relacionados no mesmo diretório de feature | MEDIO |
| 12 | Hooks Rules | Hooks no topo do componente, nunca em condicionais | BLOQUEANTE |
| 13 | Zero Warnings | Corrigir, não suprimir — `eslint-disable` requer justificativa | ALTO |
| 14 | Soft Delete | Nunca deletar registros fisicamente no frontend ou API calls | BLOQUEANTE |

---

## Padrão 1 — TypeScript Strict (BLOQUEANTE)

### Regra

Zero `any` em todo o código. TypeScript strict mode habilitado (`strict: true`, `noImplicitAny: true`, `noUnusedLocals: true`). Casts com `as` requerem comentário justificando.

### Correto

```tsx
interface CandidatoProps {
  readonly nome: string;
  readonly cpf: string;
  readonly modalidade: ModalidadeConcorrencia;
}

function CandidatoCard({ nome, cpf, modalidade }: CandidatoProps) {
  return <div>{nome} — {maskCpf(cpf)}</div>;
}
```

### Incorreto

```tsx
// ERRADO: any
function CandidatoCard({ nome, cpf, modalidade }: any) { ... }

// ERRADO: as sem justificativa
const data = response as CandidatoData;

// CORRETO: as com justificativa
// Cast seguro: resposta validada pelo Zod schema acima
const data = validated as CandidatoData;
```

---

## Padrão 2 — Named Exports (ALTO)

### Regra

Sempre usar named exports. `export default` impede tree-shaking eficiente e dificulta refatoração (renomear imports).

### Correto

```tsx
// inscricao-form.tsx
export function InscricaoForm() { ... }

// uso:
import { InscricaoForm } from './inscricao-form';
```

### Incorreto

```tsx
// ERRADO
export default function InscricaoForm() { ... }

// Permite imports inconsistentes:
import InscricaoForm from './inscricao-form';
import MeuForm from './inscricao-form'; // Mesmo componente, nome diferente
```

---

## Padrão 3 — Function Components (BLOQUEANTE)

### Regra

Sempre function components. A única exceção é `ErrorBoundary` (API de class component do React não tem equivalente em hooks).

### Correto

```tsx
export function InscricaoForm({ onSubmit }: InscricaoFormProps) {
  const [step, setStep] = useState(0);
  return <form onSubmit={handleSubmit(onSubmit)}>...</form>;
}
```

### Incorreto

```tsx
// ERRADO: class component
export class InscricaoForm extends Component<InscricaoFormProps> {
  render() { return <form>...</form>; }
}
```

---

## Padrão 5 — Schema-First com Zod (ALTO)

### Regra

Toda validação de formulário usa Zod schemas. Types são inferidos do schema com `z.infer<typeof schema>`. Nunca definir o type manualmente e o schema separadamente (ficam dessincronizados).

### Correto

```tsx
const inscricaoSchema = z.object({
  cpf: z.string().length(11).refine(isValidCpf, 'CPF inválido'),
  nome: z.string().min(3),
});

type InscricaoData = z.infer<typeof inscricaoSchema>;

const form = useForm<InscricaoData>({
  resolver: zodResolver(inscricaoSchema),
});
```

### Incorreto

```tsx
// ERRADO: type e schema definidos separadamente
interface InscricaoData {
  cpf: string;
  nome: string;
  email: string; // Adicionou campo aqui mas esqueceu no schema
}

const inscricaoSchema = z.object({
  cpf: z.string(),
  nome: z.string(),
  // email ausente — dessincronizado!
});
```

---

## Padrão 6 — PII Masking LGPD (BLOQUEANTE)

### Regra

CPF mascarado como `***.***.***-XX` (2 dígitos verificadores visíveis, padrão SERPRO/Gov.br). Nunca logar nome completo + CPF juntos. Nunca armazenar PII em localStorage/sessionStorage.

### Correto

```tsx
import { maskCpf } from '@uniplus-react/shared-govbr';

console.error(`Falha na inscrição: ${maskCpf(cpf)}`);
// Output: Falha na inscrição: ***.***.***-09
```

### Incorreto

```tsx
// ERRADO: CPF completo em log
console.error(`Falha: ${cpf}`);
// Output: Falha: 12345678909

// ERRADO: PII em localStorage
localStorage.setItem('candidato', JSON.stringify({ cpf, nome }));
```

---

## Padrão 7 — Acessibilidade (BLOQUEANTE)

### Regra

Todo componente interativo deve ter: ARIA label ou texto visível, role semântico, suporte a teclado (Tab, Enter, Esc), contraste 4.5:1 mínimo.

### Correto

```tsx
<button
  aria-label="Confirmar inscrição"
  onClick={handleConfirm}
  className="focus-govbr"
>
  Confirmar
</button>

<input
  id="cpf"
  aria-label="CPF do candidato"
  aria-invalid={!!errors.cpf}
  aria-describedby={errors.cpf ? 'cpf-error' : undefined}
/>
{errors.cpf && <span id="cpf-error" role="alert">{errors.cpf.message}</span>}
```

### Incorreto

```tsx
// ERRADO: div clicável sem role nem keyboard support
<div onClick={handleConfirm}>Confirmar</div>

// ERRADO: input sem label
<input placeholder="CPF" />

// ERRADO: erro sem role="alert"
{errors.cpf && <span className="text-red-500">{errors.cpf.message}</span>}
```

---

## Padrão 10 — Sem Estado Derivado (ALTO)

### Regra

Nunca usar `useState` para dados que podem ser computados de outro estado. Usar `useMemo` para cálculos caros, ou variável simples para operações triviais.

### Correto

```tsx
const [candidatos, setCandidatos] = useState<Candidato[]>([]);
const [filtro, setFiltro] = useState('');

// Derivado — não precisa de useState
const candidatosFiltrados = useMemo(
  () => candidatos.filter(c => c.nome.includes(filtro)),
  [candidatos, filtro]
);
const total = candidatosFiltrados.length;
```

### Incorreto

```tsx
// ERRADO: estado duplicado/derivado
const [candidatos, setCandidatos] = useState<Candidato[]>([]);
const [candidatosFiltrados, setCandidatosFiltrados] = useState<Candidato[]>([]);
const [total, setTotal] = useState(0);

useEffect(() => {
  const filtered = candidatos.filter(c => c.nome.includes(filtro));
  setCandidatosFiltrados(filtered); // ERRADO: useEffect para derivar estado
  setTotal(filtered.length);        // ERRADO: estado redundante
}, [candidatos, filtro]);
```

---

## Padrão 12 — Hooks Rules (BLOQUEANTE)

### Regra

Hooks devem ser chamados no topo do componente, nunca dentro de condicionais, loops ou callbacks. Ordem dos hooks deve ser consistente entre renderizações.

### Correto

```tsx
export function InscricaoForm({ processoId }: Props) {
  // Todos os hooks no topo, incondicionalmente
  const form = useForm<InscricaoData>({ resolver: zodResolver(schema) });
  const { data: editais } = useEditais(processoId);
  const [step, setStep] = useState(0);

  // Condicionais DEPOIS dos hooks
  if (!editais) return <LoadingSkeleton />;
  return <form>...</form>;
}
```

### Incorreto

```tsx
export function InscricaoForm({ processoId }: Props) {
  // ERRADO: hook dentro de condicional
  if (processoId) {
    const { data } = useEditais(processoId);
  }

  // ERRADO: hook em callback
  const handleClick = () => {
    const [value, setValue] = useState('');
  };
}
```
