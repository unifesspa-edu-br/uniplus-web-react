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
    <div className="flex justify-end gap-3">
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
      aria-label="Confirmar inscrição"
    >
      <p className="text-sm text-text-primary">
        Tem certeza que deseja enviar sua inscrição? Após confirmar, os dados serão registrados.
      </p>
    </Dialog>
  );
}
