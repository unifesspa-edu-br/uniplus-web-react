import { type ModalidadeConcorrencia, type OpcaoCurso } from './cota';

export interface Candidato {
  readonly cpf: string;
  readonly nomeCompleto: string;
  readonly nomeSocial?: string;
  readonly email: string;
  readonly dataNascimento: string;
  readonly telefone: string;
  readonly rg: string;
  readonly orgaoEmissor: string;
}

export interface DadosSocieconomicos {
  readonly rendaFamiliarBruta: number;
  readonly quantidadeMembros: number;
  readonly escola: 'publica' | 'privada' | 'mista';
  readonly ppiAutodeclaracao: boolean;
  readonly quilombola: boolean;
  readonly pcd: boolean;
  readonly tipoPcd?: string;
}

export interface InscricaoFormData {
  readonly candidato: Candidato;
  readonly dadosSocieconomicos: DadosSocieconomicos;
  readonly modalidade: ModalidadeConcorrencia;
  readonly opcaoCurso1: OpcaoCurso;
  readonly opcaoCurso2?: OpcaoCurso;
  readonly aceitaTermos: boolean;
  readonly bonusRegional: boolean;
}

export type StatusInscricao =
  | 'rascunho'
  | 'submetida'
  | 'homologada'
  | 'indeferida'
  | 'cancelada';
