import { render, screen } from '@testing-library/react';
import { App } from './app';
import { Providers } from './providers';

function renderApp() {
  return render(
    <Providers>
      <App />
    </Providers>,
  );
}

describe('App', () => {
  it('deve renderizar o header Gov.br', () => {
    renderApp();
    expect(screen.getByRole('banner')).toBeTruthy();
  });

  it('deve renderizar o título do sistema', () => {
    renderApp();
    expect(screen.getByText(/Sistema Unificado CEPS/i)).toBeTruthy();
  });

  it('deve renderizar o formulário de inscrição', () => {
    renderApp();
    expect(screen.getByText(/Inscrição — Processo Seletivo/i)).toBeTruthy();
  });
});
