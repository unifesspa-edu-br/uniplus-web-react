import { type ReactNode } from 'react';
import { GovbrHeader } from './govbr-header';
import { GovbrFooter } from './govbr-footer';

interface AppLayoutProps {
  readonly titulo: string;
  readonly subtitulo?: string;
  readonly children: ReactNode;
}

export function AppLayout({ titulo, subtitulo, children }: AppLayoutProps) {
  return (
    <div className="govbr-app-layout">
      <GovbrHeader titulo={titulo} subtitulo={subtitulo} />
      <main className="govbr-app-layout__main" role="main" id="conteudo-principal">
        <a href="#conteudo-principal" className="sr-only focus:not-sr-only">
          Pular para o conteúdo principal
        </a>
        {children}
      </main>
      <GovbrFooter />
    </div>
  );
}
