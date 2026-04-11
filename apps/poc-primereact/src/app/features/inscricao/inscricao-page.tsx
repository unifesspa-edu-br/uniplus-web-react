import { TabView, TabPanel } from 'primereact/tabview';
import { Button } from 'primereact/button';
import { useInscricaoForm } from './hooks/use-inscricao-form';
import { DadosPessoaisTab } from './components/dados-pessoais-tab';
import { ModalidadeTab } from './components/modalidade-tab';
import { RevisaoTab } from './components/revisao-tab';
import { ConfirmacaoDialog } from './components/confirmacao-dialog';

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

  if (submitStatus === 'error') {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 px-5 py-4 rounded-lg border border-danger bg-danger/10" role="alert" aria-live="assertive">
          <svg aria-hidden="true" className="w-6 h-6 shrink-0 text-danger" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <div>
            <p className="text-base font-semibold text-danger m-0">Formulário incompleto</p>
            <p className="text-sm text-text-secondary m-0 mt-1">
              Preencha todos os campos obrigatórios antes de enviar.
            </p>
          </div>
        </div>
        <Button label="Voltar ao formulário" onClick={resetarFormulario} />
      </div>
    );
  }

  if (submitStatus === 'success') {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 px-5 py-4 rounded-lg border border-success bg-success/10" role="status" aria-live="polite">
          <svg aria-hidden="true" className="w-6 h-6 shrink-0 text-success" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <div>
            <p className="text-base font-semibold text-success m-0">Inscrição enviada com sucesso!</p>
            <p className="text-sm text-text-secondary m-0 mt-1">
              Acompanhe o resultado no e-mail de confirmação enviado.
            </p>
          </div>
        </div>

        {/* Mostrar a tab de Revisão abaixo do sucesso, como na referência */}
        <TabView activeIndex={2}>
          <TabPanel header="Dados Pessoais" pt={TAB_PT} disabled>
            <div />
          </TabPanel>
          <TabPanel header="Documentos" pt={TAB_PT} disabled>
            <div />
          </TabPanel>
          <TabPanel header="Revisão" pt={TAB_PT}>
            <RevisaoTab form={form} />
          </TabPanel>
        </TabView>

        <div className="flex justify-end">
          <Button
            label="Enviar Inscrição"
            onClick={resetarFormulario}
            className="govbr-btn-secondary"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text-primary m-0">
          Inscrição — Processo Seletivo 2026
        </h1>
        <p className="text-sm text-text-secondary mt-2 m-0">
          Preencha seus dados, selecione a modalidade de concorrência e revise antes de enviar.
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
          <TabPanel header="Documentos" pt={TAB_PT}>
            <ModalidadeTab form={form} />
          </TabPanel>
          <TabPanel header="Revisão" pt={TAB_PT}>
            <RevisaoTab form={form} />
          </TabPanel>
        </TabView>

        {/* Navegação entre tabs */}
        <div className="flex justify-end mt-6">
          {activeTab > 0 && (
            <Button
              type="button"
              label="Voltar"
              onClick={voltarTab}
              className="govbr-btn-secondary mr-3"
            />
          )}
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
              label="Enviar Inscrição"
              onClick={abrirConfirmacao}
              className="govbr-btn-secondary"
            />
          )}
        </div>
      </form>

      <ConfirmacaoDialog
        visible={showDialog}
        onConfirm={confirmarInscricao}
        onCancel={cancelarConfirmacao}
      />
    </div>
  );
}
