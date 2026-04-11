import { InputText } from 'primereact/inputtext';
import { type UseFormReturn } from 'react-hook-form';
import { type InscricaoFormData } from '../inscricao-schema';

interface DadosPessoaisTabProps {
  readonly form: UseFormReturn<InscricaoFormData>;
}

function formatCpfInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9)
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

export function DadosPessoaisTab({ form }: DadosPessoaisTabProps) {
  const {
    register,
    setValue,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-4" role="tabpanel" aria-label="Dados Pessoais">
      <h2 className="text-xl font-semibold text-text-primary">Dados Pessoais</h2>

      {/* CPF */}
      <div className="flex flex-col gap-1">
        <label htmlFor="cpf" className="text-sm font-semibold text-text-primary">
          CPF <span className="text-danger">*</span>
        </label>
        <InputText
          id="cpf"
          {...register('cpf')}
          onChange={(e) => {
            const formatted = formatCpfInput(e.target.value);
            setValue('cpf', formatted, { shouldValidate: false });
          }}
          placeholder="000.000.000-00"
          aria-invalid={!!errors.cpf}
          aria-describedby={errors.cpf ? 'cpf-error' : undefined}
          aria-required="true"
          maxLength={14}
        />
        {errors.cpf && (
          <span id="cpf-error" role="alert" className="text-sm text-danger">
            {errors.cpf.message}
          </span>
        )}
      </div>

      {/* Nome completo */}
      <div className="flex flex-col gap-1">
        <label htmlFor="nomeCompleto" className="text-sm font-semibold text-text-primary">
          Nome completo <span className="text-danger">*</span>
        </label>
        <InputText
          id="nomeCompleto"
          {...register('nomeCompleto')}
          placeholder="Digite seu nome completo"
          aria-invalid={!!errors.nomeCompleto}
          aria-describedby={errors.nomeCompleto ? 'nome-error' : undefined}
          aria-required="true"
        />
        {errors.nomeCompleto && (
          <span id="nome-error" role="alert" className="text-sm text-danger">
            {errors.nomeCompleto.message}
          </span>
        )}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm font-semibold text-text-primary">
          Email <span className="text-danger">*</span>
        </label>
        <InputText
          id="email"
          type="email"
          {...register('email')}
          placeholder="seu.email@exemplo.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          aria-required="true"
        />
        {errors.email && (
          <span id="email-error" role="alert" className="text-sm text-danger">
            {errors.email.message}
          </span>
        )}
      </div>

      {/* Data de nascimento */}
      <div className="flex flex-col gap-1">
        <label htmlFor="dataNascimento" className="text-sm font-semibold text-text-primary">
          Data de nascimento <span className="text-danger">*</span>
        </label>
        <InputText
          id="dataNascimento"
          type="date"
          {...register('dataNascimento')}
          aria-invalid={!!errors.dataNascimento}
          aria-describedby={errors.dataNascimento ? 'data-error' : undefined}
          aria-required="true"
        />
        {errors.dataNascimento && (
          <span id="data-error" role="alert" className="text-sm text-danger">
            {errors.dataNascimento.message}
          </span>
        )}
      </div>
    </div>
  );
}
