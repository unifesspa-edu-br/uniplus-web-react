/**
 * Mascara CPF para uso em logs conforme LGPD.
 * Formato: ***.***.***-XX (exibe apenas dígitos verificadores)
 */
export function maskCpfForLog(cpf: string): string {
  const cleaned = cpf.replace(/\D/g, '');
  if (cleaned.length !== 11) return '***.***.***-**';
  return `***.***.***-${cleaned.slice(9)}`;
}

/**
 * Mascara email para uso em logs.
 * Formato: j***@unifesspa.edu.br
 */
export function maskEmailForLog(email: string): string {
  const [localPart, domain] = email.split('@');
  if (!localPart || !domain) return '***@***';
  return `${localPart.charAt(0)}***@${domain}`;
}

/**
 * Mascara nome para uso em logs.
 * Formato: primeiro nome + iniciais
 */
export function maskNameForLog(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return '***';
  if (parts.length === 1) return parts[0];
  const rest = parts.slice(1).map((p) => `${p.charAt(0)}.`);
  return `${parts[0]} ${rest.join(' ')}`;
}
