import { RadioButton } from 'primereact/radiobutton';
import { type UseFormReturn } from 'react-hook-form';
import { type InscricaoFormData, MODALIDADES, OPCOES_CURSO } from '../inscricao-schema';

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
  const opcaoCursoAtual = watch('opcaoCurso');

  return (
    <div className="space-y-8" role="tabpanel" aria-label="Documentos">
      {/* Modalidades de concorrência */}
      <fieldset>
        <legend className="text-[12.8px] font-semibold text-gray-80 mb-3">
          Modalidade de concorrência <span className="text-danger">*</span>
        </legend>
        <div
          className="space-y-3"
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
                className="text-[14px] text-gray-80 cursor-pointer"
              >
                {mod.label}
              </label>
            </div>
          ))}
        </div>
        {errors.modalidade && (
          <span id="modalidade-error" role="alert" className="text-[11.2px] text-danger mt-2 block">
            {errors.modalidade.message}
          </span>
        )}
      </fieldset>

      {/* Opção de curso */}
      <fieldset>
        <legend className="text-[12.8px] font-semibold text-gray-80 mb-3">
          Opção de curso <span className="text-danger">*</span>
        </legend>
        <div
          className="space-y-3"
          role="radiogroup"
          aria-label="Opção de curso"
          aria-invalid={!!errors.opcaoCurso}
          aria-describedby={errors.opcaoCurso ? 'opcao-error' : undefined}
        >
          {OPCOES_CURSO.map((opcao) => (
            <div key={opcao.value} className="flex items-center gap-3">
              <RadioButton
                inputId={`opcao-${opcao.value}`}
                name="opcaoCurso"
                value={opcao.value}
                checked={opcaoCursoAtual === opcao.value}
                onChange={(e) => setValue('opcaoCurso', e.value, { shouldValidate: true })}
              />
              <label
                htmlFor={`opcao-${opcao.value}`}
                className="text-[14px] text-gray-80 cursor-pointer"
              >
                {opcao.label}
              </label>
            </div>
          ))}
        </div>
        {errors.opcaoCurso && (
          <span id="opcao-error" role="alert" className="text-[11.2px] text-danger mt-2 block">
            {errors.opcaoCurso.message}
          </span>
        )}
      </fieldset>
    </div>
  );
}
