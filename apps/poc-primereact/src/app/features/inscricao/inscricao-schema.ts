import { z } from 'zod';
import { isValidCpf } from '@uniplus-react/shared-govbr';

export const MODALIDADES = [
  { value: 'AC', label: 'Ampla Concorrência (AC)' },
  { value: 'LB_PPI', label: 'Cota — Renda ≤1 SM + PPI (LB_PPI)' },
  { value: 'LB_Q', label: 'Cota — Renda ≤1 SM + Quilombola (LB_Q)' },
  { value: 'LB_PcD', label: 'Cota — Renda ≤1 SM + PcD (LB_PcD)' },
  { value: 'LB_EP', label: 'Cota — Renda ≤1 SM + Escola Pública (LB_EP)' },
  { value: 'LI_PPI', label: 'Cota — PPI (LI_PPI)' },
  { value: 'LI_Q', label: 'Cota — Quilombola (LI_Q)' },
] as const;

export const CURSOS = [
  { value: 'si-maraba', label: 'Sistemas de Informação — Marabá (Integral)' },
  { value: 'cc-maraba', label: 'Ciência da Computação — Marabá (Integral)' },
  { value: 'eng-comp-maraba', label: 'Engenharia da Computação — Marabá (Integral)' },
  { value: 'mat-maraba', label: 'Matemática — Marabá (Noturno)' },
  { value: 'dir-maraba', label: 'Direito — Marabá (Integral)' },
  { value: 'med-maraba', label: 'Medicina — Marabá (Integral)' },
  { value: 'enf-maraba', label: 'Enfermagem — Marabá (Integral)' },
  { value: 'ped-maraba', label: 'Pedagogia — Marabá (Noturno)' },
] as const;

export const dadosPessoaisSchema = z.object({
  cpf: z
    .string()
    .min(1, 'CPF é obrigatório')
    .refine((val) => isValidCpf(val.replace(/\D/g, '')), 'CPF inválido'),
  nomeCompleto: z
    .string()
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(200, 'Nome muito longo'),
  email: z.string().min(1, 'Email é obrigatório').email('Email inválido'),
  dataNascimento: z
    .string()
    .min(1, 'Data de nascimento é obrigatória')
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Data no formato AAAA-MM-DD'),
});

export const modalidadeSchema = z.object({
  modalidade: z.string().min(1, 'Selecione uma modalidade de concorrência'),
  opcaoCurso1: z.string().min(1, 'Selecione a 1ª opção de curso'),
  opcaoCurso2: z.string().optional(),
});

export const inscricaoSchema = dadosPessoaisSchema.merge(modalidadeSchema);

export type InscricaoFormData = z.infer<typeof inscricaoSchema>;
