import { describe, it, expect } from 'vitest';
import { dadosPessoaisSchema, modalidadeSchema, inscricaoSchema } from './inscricao-schema';

describe('dadosPessoaisSchema', () => {
  it('deve validar dados pessoais válidos', () => {
    const result = dadosPessoaisSchema.safeParse({
      cpf: '529.982.247-25',
      nomeCompleto: 'Maria da Silva',
      email: 'maria@email.com',
      dataNascimento: '1990-01-15',
    });
    expect(result.success).toBe(true);
  });

  it('deve rejeitar CPF inválido', () => {
    const result = dadosPessoaisSchema.safeParse({
      cpf: '000.000.000-00',
      nomeCompleto: 'Maria da Silva',
      email: 'maria@email.com',
      dataNascimento: '1990-01-15',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('CPF inválido');
    }
  });

  it('deve rejeitar email inválido', () => {
    const result = dadosPessoaisSchema.safeParse({
      cpf: '529.982.247-25',
      nomeCompleto: 'Maria da Silva',
      email: 'invalido',
      dataNascimento: '1990-01-15',
    });
    expect(result.success).toBe(false);
  });

  it('deve rejeitar nome com menos de 3 caracteres', () => {
    const result = dadosPessoaisSchema.safeParse({
      cpf: '529.982.247-25',
      nomeCompleto: 'Ma',
      email: 'maria@email.com',
      dataNascimento: '1990-01-15',
    });
    expect(result.success).toBe(false);
  });

  it('deve rejeitar data de nascimento em formato errado', () => {
    const result = dadosPessoaisSchema.safeParse({
      cpf: '529.982.247-25',
      nomeCompleto: 'Maria da Silva',
      email: 'maria@email.com',
      dataNascimento: '15/01/1990',
    });
    expect(result.success).toBe(false);
  });
});

describe('modalidadeSchema', () => {
  it('deve validar modalidade e curso válidos', () => {
    const result = modalidadeSchema.safeParse({
      modalidade: 'AC',
      opcaoCurso1: 'si-maraba',
      opcaoCurso2: 'cc-maraba',
    });
    expect(result.success).toBe(true);
  });

  it('deve rejeitar quando modalidade está vazia', () => {
    const result = modalidadeSchema.safeParse({
      modalidade: '',
      opcaoCurso1: 'si-maraba',
    });
    expect(result.success).toBe(false);
  });

  it('deve rejeitar quando curso 1 está vazio', () => {
    const result = modalidadeSchema.safeParse({
      modalidade: 'AC',
      opcaoCurso1: '',
    });
    expect(result.success).toBe(false);
  });

  it('deve aceitar curso 2 opcional vazio', () => {
    const result = modalidadeSchema.safeParse({
      modalidade: 'AC',
      opcaoCurso1: 'si-maraba',
      opcaoCurso2: '',
    });
    expect(result.success).toBe(true);
  });
});

describe('inscricaoSchema (completo)', () => {
  it('deve validar inscrição completa', () => {
    const result = inscricaoSchema.safeParse({
      cpf: '529.982.247-25',
      nomeCompleto: 'Maria da Silva',
      email: 'maria@email.com',
      dataNascimento: '1990-01-15',
      modalidade: 'LB_PPI',
      opcaoCurso1: 'si-maraba',
      opcaoCurso2: 'cc-maraba',
    });
    expect(result.success).toBe(true);
  });
});
