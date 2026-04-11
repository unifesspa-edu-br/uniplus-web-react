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
        <div className="govbr-message-error flex items-center gap-3 px-[20px] py-[16px] rounded" role="alert" aria-live="assertive">
          <svg aria-hidden="true" className="w-6 h-6 shrink-0 text-danger" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <div>
            <p className="font-semibold text-[12.8px] text-gray-80 m-0">Formulário incompleto</p>
            <p className="text-[12.8px] text-gray-60 m-0 mt-1">
              Preencha todos os campos obrigatórios antes de enviar a inscrição.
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
        <div>
          <h1 className="text-[32px] font-bold text-gray-80 m-0">
            Inscrição — Processo Seletivo 2026
          </h1>
          <p className="text-[12.8px] text-gray-60 mt-2 m-0">
            Preencha seus dados, selecione a modalidade de concorrência e revise antes de enviar.
          </p>
        </div>

        <div className="govbr-message-success flex items-center gap-3 px-[20px] py-[16px] rounded" role="status" aria-live="polite">
          <svg aria-hidden="true" className="w-6 h-6 shrink-0 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <div>
            <p className="font-semibold text-[12.8px] text-gray-80 m-0">Inscrição enviada com sucesso!</p>
            <p className="text-[12.8px] text-gray-60 m-0 mt-1">
              Sua inscrição foi registrada. Você receberá um e-mail de confirmação em breve.
            </p>
          </div>
        </div>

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
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[32px] font-bold text-gray-80 m-0">
          Inscrição — Processo Seletivo 2026
        </h1>
        <p className="text-[12.8px] text-gray-60 mt-2 m-0">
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
