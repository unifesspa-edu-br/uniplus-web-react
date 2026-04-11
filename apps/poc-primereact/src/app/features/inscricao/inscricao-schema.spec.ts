import { describe, it, expect } from 'vitest';
import { dadosPessoaisSchema, documentosSchema, inscricaoSchema } from './inscricao-schema';

describe('dadosPessoaisSchema', () => {
  it('deve validar dados pessoais válidos', () => {
    const result = dadosPessoaisSchema.safeParse({
      nomeCompleto: 'Maria da Silva',
      cpf: '529.982.247-25',
      email: 'maria@email.com',
      cursoPretendido: 'cc',
      cidade: 'maraba',
    });
    expect(result.success).toBe(true);
  });

  it('deve rejeitar CPF inválido', () => {
    const result = dadosPessoaisSchema.safeParse({
      nomeCompleto: 'Maria da Silva',
      cpf: '000.000.000-00',
      email: 'maria@email.com',
      cursoPretendido: 'cc',
      cidade: 'maraba',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('CPF inválido');
    }
  });

  it('deve rejeitar email inválido', () => {
    const result = dadosPessoaisSchema.safeParse({
      nomeCompleto: 'Maria da Silva',
      cpf: '529.982.247-25',
      email: 'invalido',
      cursoPretendido: 'cc',
      cidade: 'maraba',
    });
    expect(result.success).toBe(false);
  });

  it('deve rejeitar nome com menos de 3 caracteres', () => {
    const result = dadosPessoaisSchema.safeParse({
      nomeCompleto: 'Ma',
      cpf: '529.982.247-25',
      email: 'maria@email.com',
      cursoPretendido: 'cc',
      cidade: 'maraba',
    });
    expect(result.success).toBe(false);
  });

  it('deve rejeitar curso vazio', () => {
    const result = dadosPessoaisSchema.safeParse({
      nomeCompleto: 'Maria da Silva',
      cpf: '529.982.247-25',
      email: 'maria@email.com',
      cursoPretendido: '',
      cidade: 'maraba',
    });
    expect(result.success).toBe(false);
  });
});

describe('documentosSchema', () => {
  it('deve validar modalidade e opção de curso válidos', () => {
    const result = documentosSchema.safeParse({
      modalidade: 'AC',
      opcaoCurso: '1',
    });
    expect(result.success).toBe(true);
  });

  it('deve rejeitar quando modalidade está vazia', () => {
    const result = documentosSchema.safeParse({
      modalidade: '',
      opcaoCurso: '1',
    });
    expect(result.success).toBe(false);
  });

  it('deve rejeitar quando opção de curso está vazia', () => {
    const result = documentosSchema.safeParse({
      modalidade: 'AC',
      opcaoCurso: '',
    });
    expect(result.success).toBe(false);
  });
});

describe('inscricaoSchema (completo)', () => {
  it('deve validar inscrição completa', () => {
    const result = inscricaoSchema.safeParse({
      nomeCompleto: 'Maria da Silva',
      cpf: '529.982.247-25',
      email: 'maria@email.com',
      cursoPretendido: 'cc',
      cidade: 'maraba',
      modalidade: 'LB_PPI',
      opcaoCurso: '1',
    });
    expect(result.success).toBe(true);
  });
});
