import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { inscricaoSchema, dadosPessoaisSchema, modalidadeSchema, type InscricaoFormData } from '../inscricao-schema';

export function useInscricaoForm() {
  const [activeTab, setActiveTab] = useState(0);
  const [showDialog, setShowDialog] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const form = useForm<InscricaoFormData>({
    resolver: zodResolver(inscricaoSchema),
    mode: 'onBlur',
    defaultValues: {
      cpf: '',
      nomeCompleto: '',
      email: '',
      dataNascimento: '',
      modalidade: '',
      opcaoCurso1: '',
      opcaoCurso2: '',
    },
  });

  const avancarTab = async () => {
    let isValid = false;

    if (activeTab === 0) {
      isValid = await form.trigger(['cpf', 'nomeCompleto', 'email', 'dataNascimento']);
      // Validate against dadosPessoaisSchema
      if (isValid) {
        const values = form.getValues();
        const result = dadosPessoaisSchema.safeParse(values);
        isValid = result.success;
      }
    } else if (activeTab === 1) {
      isValid = await form.trigger(['modalidade', 'opcaoCurso1']);
      if (isValid) {
        const values = form.getValues();
        const result = modalidadeSchema.safeParse(values);
        isValid = result.success;
      }
    }

    if (isValid && activeTab < 2) {
      setActiveTab(activeTab + 1);
    }
  };

  const voltarTab = () => {
    if (activeTab > 0) {
      setActiveTab(activeTab - 1);
    }
  };

  const abrirConfirmacao = () => {
    setShowDialog(true);
  };

  const confirmarInscricao = () => {
    setShowDialog(false);
    setSubmitStatus('success');
  };

  const cancelarConfirmacao = () => {
    setShowDialog(false);
  };

  const resetarFormulario = () => {
    form.reset();
    setActiveTab(0);
    setSubmitStatus('idle');
  };

  return {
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
  };
}
