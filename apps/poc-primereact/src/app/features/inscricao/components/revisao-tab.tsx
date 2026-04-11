import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { type UseFormReturn } from 'react-hook-form';
import {
  type InscricaoFormData,
  MODALIDADES,
  CURSOS,
  CIDADES,
  OPCOES_CURSO,
} from '../inscricao-schema';

interface RevisaoTabProps {
  readonly form: UseFormReturn<InscricaoFormData>;
}

export function RevisaoTab({ form }: RevisaoTabProps) {
  const values = form.getValues();

  const cursoLabel =
    CURSOS.find((c) => c.value === values.cursoPretendido)?.label ?? '—';
  const cidadeLabel =
    CIDADES.find((c) => c.value === values.cidade)?.label ?? '—';
  const modalidadeLabel =
    MODALIDADES.find((m) => m.value === values.modalidade)?.label ?? '—';
  const opcaoCursoLabel =
    OPCOES_CURSO.find((o) => o.value === values.opcaoCurso)?.label ?? '—';

  const dadosRevisao = [
    { campo: 'Nome completo', valor: values.nomeCompleto || '—' },
    { campo: 'CPF', valor: values.cpf || '—' },
    { campo: 'E-mail', valor: values.email || '—' },
    { campo: 'Curso', valor: cursoLabel },
    { campo: 'Cidade', valor: cidadeLabel },
    { campo: 'Modalidade de concorrência', valor: modalidadeLabel },
    { campo: 'Opção de curso', valor: opcaoCursoLabel },
  ];

  return (
    <div className="space-y-4" role="tabpanel" aria-label="Revisão">
      <h2 className="text-[24px] font-bold text-gray-80">Revisão da Inscrição</h2>
      <p className="text-[12.8px] text-gray-60">
        Confira os dados preenchidos antes de enviar sua inscrição.
      </p>

      <DataTable
        value={dadosRevisao}
        aria-label="Dados da inscrição para revisão"
        showGridlines
        pt={{
          bodyRow: {
            className: 'even:bg-gray-2 hover:bg-primary-lightest border-t border-gray-10 transition-colors',
          },
          bodyCell: {
            className: 'px-[16px] py-[12px] text-[12.8px] text-gray-80',
          },
        }}
      >
        <Column
          field="campo"
          header="Campo"
          pt={{
            headerCell: {
              className: 'px-[16px] py-[12px] text-left text-[12.8px] font-semibold text-white bg-primary',
            },
          }}
        />
        <Column
          field="valor"
          header="Valor informado"
          pt={{
            headerCell: {
              className: 'px-[16px] py-[12px] text-left text-[12.8px] font-semibold text-white bg-primary',
            },
          }}
        />
      </DataTable>
    </div>
  );
}
