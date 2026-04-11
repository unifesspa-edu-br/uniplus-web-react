import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { type UseFormReturn } from 'react-hook-form';
import { type InscricaoFormData, MODALIDADES, CURSOS } from '../inscricao-schema';
import { maskCpf } from '@uniplus-react/shared-govbr';

interface RevisaoTabProps {
  readonly form: UseFormReturn<InscricaoFormData>;
}

export function RevisaoTab({ form }: RevisaoTabProps) {
  const values = form.getValues();

  const modalidadeLabel =
    MODALIDADES.find((m) => m.value === values.modalidade)?.label ?? values.modalidade;
  const curso1Label =
    CURSOS.find((c) => c.value === values.opcaoCurso1)?.label ?? values.opcaoCurso1;
  const curso2Label = values.opcaoCurso2
    ? (CURSOS.find((c) => c.value === values.opcaoCurso2)?.label ?? values.opcaoCurso2)
    : '—';

  const dadosRevisao = [
    { campo: 'CPF', valor: maskCpf(values.cpf) },
    { campo: 'Nome completo', valor: values.nomeCompleto },
    { campo: 'Email', valor: values.email },
    { campo: 'Data de nascimento', valor: values.dataNascimento },
    { campo: 'Modalidade', valor: modalidadeLabel },
    { campo: '1ª opção de curso', valor: curso1Label },
    { campo: '2ª opção de curso', valor: curso2Label },
  ];

  return (
    <div className="space-y-4" role="tabpanel" aria-label="Revisão">
      <h2 className="text-xl font-semibold text-text-primary">Revisão dos Dados</h2>
      <p className="text-sm text-text-secondary">
        Confira os dados da inscrição antes de confirmar.
      </p>

      <DataTable
        value={dadosRevisao}
        aria-label="Dados da inscrição para revisão"
        showGridlines
      >
        <Column field="campo" header="Campo" />
        <Column field="valor" header="Valor" />
      </DataTable>
    </div>
  );
}
