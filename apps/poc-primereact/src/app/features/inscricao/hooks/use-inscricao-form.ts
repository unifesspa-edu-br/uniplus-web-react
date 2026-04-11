import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import {
  inscricaoSchema,
  dadosPessoaisSchema,
  documentosSchema,
  type InscricaoFormData,
} from '../inscricao-schema';

export function useInscricaoForm() {
  const [activeTab, setActiveTab] = useState(0);
  const [showDialog, setShowDialog] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const form = useForm<InscricaoFormData>({
    resolver: zodResolver(inscricaoSchema),
    mode: 'onBlur',
    defaultValues: {
      nomeCompleto: '',
      cpf: '',
      email: '',
      cursoPretendido: '',
      cidade: '',
      modalidade: '',
      opcaoCurso: '',
    },
  });

  const avancarTab = async () => {
    let isValid = false;

    if (activeTab === 0) {
      isValid = await form.trigger(['nomeCompleto', 'cpf', 'email', 'cursoPretendido', 'cidade']);
      if (isValid) {
        const values = form.getValues();
        const result = dadosPessoaisSchema.safeParse(values);
        isValid = result.success;
      }
    } else if (activeTab === 1) {
      isValid = await form.trigger(['modalidade', 'opcaoCurso']);
      if (isValid) {
        const values = form.getValues();
        const result = documentosSchema.safeParse(values);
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

  const confirmarInscricao = async () => {
    setShowDialog(false);
    const isValid = await form.trigger();
    if (isValid) {
      setSubmitStatus('success');
    } else {
      setSubmitStatus('error');
    }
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
