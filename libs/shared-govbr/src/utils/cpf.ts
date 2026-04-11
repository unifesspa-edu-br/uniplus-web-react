/**
 * Valida CPF conforme algoritmo oficial da Receita Federal.
 */
export function isValidCpf(cpf: string): boolean {
  const cleaned = cpf.replace(/\D/g, '');

  if (cleaned.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cleaned)) return false;

  const digits = cleaned.split('').map(Number);

  for (let j = 9; j <= 10; j++) {
    let sum = 0;
    for (let i = 0; i < j; i++) {
      sum += digits[i] * (j + 1 - i);
    }
    const remainder = (sum * 10) % 11;
    const checkDigit = remainder === 10 ? 0 : remainder;
    if (digits[j] !== checkDigit) return false;
  }

  return true;
}

/**
 * Formata CPF com pontuação: 123.456.789-00
 */
export function formatCpf(cpf: string): string {
  const cleaned = cpf.replace(/\D/g, '');
  if (cleaned.length !== 11) return cpf;
  return cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

/**
 * Mascara CPF para exibição: ***.***.***-00
 * Exibe apenas os 2 últimos dígitos verificadores.
 */
export function maskCpf(cpf: string): string {
  const cleaned = cpf.replace(/\D/g, '');
  if (cleaned.length !== 11) return '***.***.***-**';
  return `***.***.***.${cleaned.slice(9)}`;
}
