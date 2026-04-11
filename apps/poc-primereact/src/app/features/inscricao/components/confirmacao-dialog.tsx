import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { type UseFormReturn } from 'react-hook-form';
import { type InscricaoFormData, MODALIDADES, CURSOS } from '../inscricao-schema';
import { maskCpf } from '@uniplus-react/shared-govbr';

interface ConfirmacaoDialogProps {
  readonly visible: boolean;
  readonly form: UseFormReturn<InscricaoFormData>;
  readonly onConfirm: () => void;
  readonly onCancel: () => void;
}

export function ConfirmacaoDialog({
  visible,
  form,
  onConfirm,
  onCancel,
}: ConfirmacaoDialogProps) {
  const values = form.getValues();

  const modalidadeLabel =
    MODALIDADES.find((m) => m.value === values.modalidade)?.label ?? values.modalidade;
  const curso1Label =
    CURSOS.find((c) => c.value === values.opcaoCurso1)?.label ?? values.opcaoCurso1;

  const footer = (
    <div className="flex justify-end gap-3">
      <Button
        label="Cancelar"
        onClick={onCancel}
        className="!bg-transparent !text-primary !border-2 !border-primary hover:!bg-surface-alt"
        aria-label="Cancelar inscrição"
      />
      <Button
        label="Confirmar inscrição"
        onClick={onConfirm}
        aria-label="Confirmar inscrição"
      />
    </div>
  );

  return (
    <Dialog
      visible={visible}
      onHide={onCancel}
      header="Confirmação de Inscrição"
      footer={footer}
      modal
      closable
      closeOnEscape
      aria-label="Confirmação de inscrição"
    >
      <div className="space-y-3">
        <p className="text-sm text-text-secondary">
          Deseja confirmar sua inscrição com os seguintes dados?
        </p>
        <dl className="space-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="font-semibold min-w-32">CPF:</dt>
            <dd>{maskCpf(values.cpf)}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-semibold min-w-32">Nome:</dt>
            <dd>{values.nomeCompleto}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-semibold min-w-32">Modalidade:</dt>
            <dd>{modalidadeLabel}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-semibold min-w-32">1ª opção:</dt>
            <dd>{curso1Label}</dd>
          </div>
        </dl>
      </div>
    </Dialog>
  );
}
