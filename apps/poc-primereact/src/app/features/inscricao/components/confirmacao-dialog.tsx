import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';

interface ConfirmacaoDialogProps {
  readonly visible: boolean;
  readonly onConfirm: () => void;
  readonly onCancel: () => void;
}

export function ConfirmacaoDialog({
  visible,
  onConfirm,
  onCancel,
}: ConfirmacaoDialogProps) {
  const footer = (
    <div className="flex justify-end gap-[12px]">
      <Button
        label="Cancelar"
        onClick={onCancel}
        className="govbr-btn-secondary"
      />
      <Button
        label="Confirmar"
        onClick={onConfirm}
        className="govbr-btn-confirm"
      />
    </div>
  );

  return (
    <Dialog
      visible={visible}
      onHide={onCancel}
      header="Confirmar inscrição"
      footer={footer}
      modal
      closable
      closeOnEscape
    >
      <p className="text-[14px] text-gray-60 m-0">
        Tem certeza que deseja enviar sua inscrição? Após confirmar, os dados serão registrados.
      </p>
    </Dialog>
  );
}
