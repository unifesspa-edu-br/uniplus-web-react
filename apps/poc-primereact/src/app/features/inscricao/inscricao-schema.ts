import { z } from 'zod';
import { isValidCpf } from '@uniplus-react/shared-govbr';

export const MODALIDADES = [
  { value: 'AC', label: 'Ampla Concorrência' },
  { value: 'LB_EP', label: 'Escola pública (renda ≤ 1 SM)' },
  { value: 'LB_PPI', label: 'Preto, pardo ou indígena (renda ≤ 1 SM)' },
  { value: 'LB_PcD', label: 'Pessoa com deficiência (renda ≤ 1 SM)' },
  { value: 'LI_EP', label: 'Escola pública (independente de renda)' },
  { value: 'LI_PPI', label: 'Preto, pardo ou indígena (independente de renda)' },
  { value: 'LI_PcD', label: 'Pessoa com deficiência (independente de renda)' },
] as const;

export const CURSOS = [
  { value: 'cc', label: 'Ciência da Computação' },
  { value: 'si', label: 'Sistemas de Informação' },
  { value: 'eng-comp', label: 'Engenharia da Computação' },
  { value: 'mat', label: 'Matemática' },
  { value: 'dir', label: 'Direito' },
  { value: 'med', label: 'Medicina' },
  { value: 'enf', label: 'Enfermagem' },
  { value: 'ped', label: 'Pedagogia' },
] as const;

export const CIDADES = [
  { value: 'maraba', label: 'Marabá — PA' },
  { value: 'rondon', label: 'Rondon do Pará — PA' },
  { value: 'sao-felix', label: 'São Félix do Xingu — PA' },
  { value: 'xinguara', label: 'Xinguara — PA' },
  { value: 'santana', label: 'Santana do Araguaia — PA' },
  { value: 'tucurui', label: 'Tucuruí — PA' },
] as const;

export const OPCOES_CURSO = [
  { value: '1', label: '1ª Opção' },
  { value: '2', label: '2ª Opção' },
] as const;

export const dadosPessoaisSchema = z.object({
  nomeCompleto: z
    .string()
    .min(1, 'Nome é obrigatório')
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(200, 'Nome muito longo'),
  cpf: z
    .string()
    .min(1, 'CPF é obrigatório')
    .refine((val) => isValidCpf(val.replace(/\D/g, '')), 'CPF inválido'),
  email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
  cursoPretendido: z.string().min(1, 'Selecione um curso'),
  cidade: z.string().min(1, 'Selecione uma cidade'),
});

export const documentosSchema = z.object({
  modalidade: z.string().min(1, 'Selecione uma modalidade de concorrência'),
  opcaoCurso: z.string().min(1, 'Selecione uma opção de curso'),
});

export const inscricaoSchema = dadosPessoaisSchema.merge(documentosSchema);

export type InscricaoFormData = z.infer<typeof inscricaoSchema>;
