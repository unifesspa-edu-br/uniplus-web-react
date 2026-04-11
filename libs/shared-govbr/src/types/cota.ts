/**
 * Modalidades de concorrência conforme Lei 12.711/2012 (atualizada pela Lei 14.723/2023).
 *
 * LB_* = renda bruta per capita ≤ 1 salário mínimo
 * LI_* = independente de renda
 * AC  = ampla concorrência
 * V   = pessoa com deficiência em ampla concorrência
 */
export type ModalidadeConcorrencia =
  | 'AC'
  | 'V'
  | 'LB_PPI'
  | 'LB_Q'
  | 'LB_PcD'
  | 'LB_EP'
  | 'LI_PPI'
  | 'LI_Q'
  | 'LI_PcD'
  | 'LI_EP';

export interface OpcaoCurso {
  readonly cursoId: string;
  readonly cursoNome: string;
  readonly campusId: string;
  readonly campusNome: string;
  readonly turno: 'matutino' | 'vespertino' | 'noturno' | 'integral';
}

export interface DistribuicaoVagas {
  readonly modalidade: ModalidadeConcorrencia;
  readonly totalVagas: number;
  readonly vagasPreenchidas: number;
}
