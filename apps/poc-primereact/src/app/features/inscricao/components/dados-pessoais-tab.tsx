import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { type UseFormReturn } from 'react-hook-form';
import { type InscricaoFormData, CURSOS, CIDADES } from '../inscricao-schema';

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
    watch,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-6" role="tabpanel" aria-label="Dados Pessoais">
      {/* Nome completo — full width */}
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

      {/* CPF + E-mail — grid 2 colunas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-semibold text-text-primary">
            E-mail <span className="text-danger">*</span>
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
      </div>

      {/* Curso pretendido + Cidade — grid 2 colunas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-1">
          <label htmlFor="cursoPretendido" className="text-sm font-semibold text-text-primary">
            Curso pretendido <span className="text-danger">*</span>
          </label>
          <Dropdown
            inputId="cursoPretendido"
            value={watch('cursoPretendido') || null}
            options={CURSOS.map((c) => ({ label: c.label, value: c.value }))}
            onChange={(e) => setValue('cursoPretendido', e.value ?? '', { shouldValidate: true })}
            placeholder="Selecione um curso"
            aria-invalid={!!errors.cursoPretendido}
            aria-describedby={errors.cursoPretendido ? 'curso-error' : undefined}
            aria-label="Curso pretendido"
          />
          {errors.cursoPretendido && (
            <span id="curso-error" role="alert" className="text-sm text-danger">
              {errors.cursoPretendido.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="cidade" className="text-sm font-semibold text-text-primary">
            Cidade <span className="text-danger">*</span>
          </label>
          <Dropdown
            inputId="cidade"
            value={watch('cidade') || null}
            options={CIDADES.map((c) => ({ label: c.label, value: c.value }))}
            onChange={(e) => setValue('cidade', e.value ?? '', { shouldValidate: true })}
            placeholder="Selecione uma cidade"
            aria-invalid={!!errors.cidade}
            aria-describedby={errors.cidade ? 'cidade-error' : undefined}
            aria-label="Cidade"
          />
          {errors.cidade && (
            <span id="cidade-error" role="alert" className="text-sm text-danger">
              {errors.cidade.message}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
