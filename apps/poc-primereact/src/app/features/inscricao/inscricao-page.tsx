import { TabView, TabPanel } from 'primereact/tabview';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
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
      <div className="space-y-4">
        <Message
          severity="success"
          text="Inscrição realizada com sucesso!"
          className="!bg-success/10 !border-success !text-success w-full"
        />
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
          aria-label="Etapas da inscrição"
        >
          <TabPanel header="Dados Pessoais">
            <DadosPessoaisTab form={form} />
          </TabPanel>
          <TabPanel header="Modalidade">
            <ModalidadeTab form={form} />
          </TabPanel>
          <TabPanel header="Revisão">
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
                className="!bg-transparent !text-primary !border-2 !border-primary hover:!bg-surface-alt"
                aria-label="Voltar para etapa anterior"
              />
            )}
          </div>
          <div>
            {activeTab < 2 && (
              <Button
                type="button"
                label="Próximo"
                onClick={avancarTab}
                aria-label="Avançar para próxima etapa"
              />
            )}
            {activeTab === 2 && (
              <Button
                type="button"
                label="Confirmar inscrição"
                onClick={abrirConfirmacao}
                aria-label="Confirmar inscrição"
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
