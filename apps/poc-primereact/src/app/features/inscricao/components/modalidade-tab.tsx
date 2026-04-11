import { RadioButton } from 'primereact/radiobutton';
import { Dropdown } from 'primereact/dropdown';
import { type UseFormReturn } from 'react-hook-form';
import { type InscricaoFormData, MODALIDADES, CURSOS } from '../inscricao-schema';

interface ModalidadeTabProps {
  readonly form: UseFormReturn<InscricaoFormData>;
}

export function ModalidadeTab({ form }: ModalidadeTabProps) {
  const {
    watch,
    setValue,
    formState: { errors },
  } = form;

  const modalidadeAtual = watch('modalidade');
  const opcaoCurso1 = watch('opcaoCurso1');

  return (
    <div className="space-y-6" role="tabpanel" aria-label="Modalidade de Concorrência">
      <h2 className="text-xl font-semibold text-text-primary">
        Modalidade de Concorrência
      </h2>

      {/* Modalidades */}
      <fieldset>
        <legend className="text-sm font-semibold text-text-primary mb-3">
          Selecione a modalidade <span className="text-danger">*</span>
        </legend>
        <div
          className="space-y-2"
          role="radiogroup"
          aria-label="Modalidades de concorrência"
          aria-invalid={!!errors.modalidade}
          aria-describedby={errors.modalidade ? 'modalidade-error' : undefined}
        >
          {MODALIDADES.map((mod) => (
            <div key={mod.value} className="flex items-center gap-3">
              <RadioButton
                inputId={`mod-${mod.value}`}
                name="modalidade"
                value={mod.value}
                checked={modalidadeAtual === mod.value}
                onChange={(e) => setValue('modalidade', e.value, { shouldValidate: true })}
              />
              <label
                htmlFor={`mod-${mod.value}`}
                className="text-sm text-text-primary cursor-pointer"
              >
                {mod.label}
              </label>
            </div>
          ))}
        </div>
        {errors.modalidade && (
          <span id="modalidade-error" role="alert" className="text-sm text-danger mt-1 block">
            {errors.modalidade.message}
          </span>
        )}
      </fieldset>

      {/* Opção de curso 1 */}
      <div className="flex flex-col gap-1">
        <label htmlFor="opcaoCurso1" className="text-sm font-semibold text-text-primary">
          1ª opção de curso <span className="text-danger">*</span>
        </label>
        <Dropdown
          inputId="opcaoCurso1"
          value={opcaoCurso1}
          options={CURSOS.map((c) => ({ label: c.label, value: c.value }))}
          onChange={(e) => setValue('opcaoCurso1', e.value, { shouldValidate: true })}
          placeholder="Selecione um curso"
          aria-invalid={!!errors.opcaoCurso1}
          aria-describedby={errors.opcaoCurso1 ? 'curso1-error' : undefined}
          aria-label="1ª opção de curso"
        />
        {errors.opcaoCurso1 && (
          <span id="curso1-error" role="alert" className="text-sm text-danger">
            {errors.opcaoCurso1.message}
          </span>
        )}
      </div>

      {/* Opção de curso 2 */}
      <div className="flex flex-col gap-1">
        <label htmlFor="opcaoCurso2" className="text-sm font-semibold text-text-primary">
          2ª opção de curso (opcional)
        </label>
        <Dropdown
          inputId="opcaoCurso2"
          value={watch('opcaoCurso2') || null}
          options={CURSOS.filter((c) => c.value !== opcaoCurso1).map((c) => ({
            label: c.label,
            value: c.value,
          }))}
          onChange={(e) => setValue('opcaoCurso2', e.value ?? '', { shouldValidate: true })}
          placeholder="Selecione um curso (opcional)"
          showClear
          aria-label="2ª opção de curso"
        />
      </div>
    </div>
  );
}
