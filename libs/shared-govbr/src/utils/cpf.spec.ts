import { isValidCpf, formatCpf, maskCpf } from './cpf';

describe('isValidCpf', () => {
  it('deve validar CPF válido', () => {
    expect(isValidCpf('529.982.247-25')).toBe(true);
  });

  it('deve rejeitar CPF com dígitos repetidos', () => {
    expect(isValidCpf('111.111.111-11')).toBe(false);
  });

  it('deve rejeitar CPF com comprimento inválido', () => {
    expect(isValidCpf('123')).toBe(false);
  });

  it('deve rejeitar CPF com dígito verificador incorreto', () => {
    expect(isValidCpf('529.982.247-00')).toBe(false);
  });
});

describe('formatCpf', () => {
  it('deve formatar CPF com pontuação', () => {
    expect(formatCpf('52998224725')).toBe('529.982.247-25');
  });

  it('deve retornar o valor original se comprimento inválido', () => {
    expect(formatCpf('123')).toBe('123');
  });
});

describe('maskCpf', () => {
  it('deve mascarar CPF exibindo apenas dígitos verificadores', () => {
    expect(maskCpf('529.982.247-25')).toBe('***.***.***.25');
  });
});
