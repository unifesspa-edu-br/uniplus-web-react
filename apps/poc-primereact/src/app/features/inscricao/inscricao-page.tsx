import { TabView, TabPanel } from 'primereact/tabview';
import { Button } from 'primereact/button';

const TAB_PT = {
  header: {
    className: 'govbr-tab-header',
  },
  headerAction: {
    className: 'govbr-tab-link focus-govbr',
  },
  content: {
    className: 'py-4',
  },
};
import { useInscricaoForm } from './hooks/use-inscricao-form';
import { DadosPessoaisTab } from './components/dados-pessoais-tab';
import { ModalidadeTab } from './components/modalidade-tab';
import { RevisaoTab } from './components/revisao-tab';
import { ConfirmacaoDialog } from './components/confirmacao-dialog';

export function InscricaoPage() {
  const {
    form,
    activeTab,
    setActiveTab,
    showDialog,
    submitStatus,
    avancarTab,
    voltarTab,
    abrirConfirmacao,
    confirmarInscricao,
    cancelarConfirmacao,
    resetarFormulario,
  } = useInscricaoForm();

  if (submitStatus === 'success') {
    return (
      <div className="space-y-4" role="status" aria-live="polite">
        <div className="flex items-center gap-3 px-4 py-3 rounded border border-success bg-success/10 text-success">
          <svg aria-hidden="true" className="w-5 h-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span className="text-sm font-medium">Inscrição realizada com sucesso!</span>
        </div>
        <p className="text-sm text-text-secondary">
          Sua inscrição foi registrada. Você receberá um email de confirmação.
        </p>
        <Button label="Nova inscrição" onClick={resetarFormulario} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Inscrição — Processo Seletivo</h1>
        <p className="text-sm text-text-secondary mt-1">
          Preencha todos os campos obrigatórios para realizar sua inscrição.
        </p>
      </div>

      <form onSubmit={(e) => e.preventDefault()} noValidate>
        <TabView
          activeIndex={activeTab}
          onTabChange={(e) => setActiveTab(e.index)}
        >
          <TabPanel header="Dados Pessoais" pt={TAB_PT}>
            <DadosPessoaisTab form={form} />
          </TabPanel>
          <TabPanel header="Modalidade" pt={TAB_PT}>
            <ModalidadeTab form={form} />
          </TabPanel>
          <TabPanel header="Revisão" pt={TAB_PT}>
            <RevisaoTab form={form} />
          </TabPanel>
        </TabView>

        {/* Navegação entre tabs */}
        <div className="flex justify-between mt-6">
          <div>
            {activeTab > 0 && (
              <Button
                type="button"
                label="Voltar"
                onClick={voltarTab}
                className="govbr-btn-secondary"
              />
            )}
          </div>
          <div>
            {activeTab < 2 && (
              <Button
                type="button"
                label="Próximo"
                onClick={avancarTab}
              />
            )}
            {activeTab === 2 && (
              <Button
                type="button"
                label="Confirmar inscrição"
                onClick={abrirConfirmacao}
              />
            )}
          </div>
        </div>
      </form>

      <ConfirmacaoDialog
        visible={showDialog}
        form={form}
        onConfirm={confirmarInscricao}
        onCancel={cancelarConfirmacao}
      />
    </div>
  );
}
