import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PrimeReactProvider } from 'primereact/api';
import { DadosPessoaisTab } from './dados-pessoais-tab';
import { inscricaoSchema, type InscricaoFormData } from '../inscricao-schema';

function Wrapper() {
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
  return (
    <PrimeReactProvider value={{ unstyled: true }}>
      <FormProvider {...form}>
        <DadosPessoaisTab form={form} />
      </FormProvider>
    </PrimeReactProvider>
  );
}

describe('DadosPessoaisTab', () => {
  it('deve renderizar os campos obrigatórios', () => {
    render(<Wrapper />);
    expect(screen.getByLabelText(/Nome completo/)).toBeTruthy();
    expect(screen.getByLabelText(/CPF/)).toBeTruthy();
    expect(screen.getByLabelText(/E-mail/)).toBeTruthy();
  });

  it('deve formatar CPF enquanto digita', async () => {
    const user = userEvent.setup();
    render(<Wrapper />);

    const cpfInput = screen.getByLabelText(/CPF/) as HTMLInputElement;
    await user.type(cpfInput, '52998224725');

    expect(cpfInput.value).toBe('529.982.247-25');
  });

  it('deve exibir erro ao deixar campo Nome vazio e sair', async () => {
    const user = userEvent.setup();
    render(<Wrapper />);

    const nomeInput = screen.getByLabelText(/Nome completo/);
    await user.click(nomeInput);
    await user.tab();

    expect(await screen.findByText(/Nome é obrigatório/i)).toBeTruthy();
  });

  it('deve marcar campo como aria-invalid quando há erro', async () => {
    const user = userEvent.setup();
    render(<Wrapper />);

    const nomeInput = screen.getByLabelText(/Nome completo/);
    await user.click(nomeInput);
    await user.tab();

    await screen.findByText(/Nome é obrigatório/i);
    expect(nomeInput.getAttribute('aria-invalid')).toBe('true');
  });
});
