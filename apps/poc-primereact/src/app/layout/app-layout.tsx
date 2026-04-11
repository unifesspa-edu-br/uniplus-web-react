import { type ReactNode } from 'react';
import { GovbrHeader } from './govbr-header';
import { GovbrFooter } from './govbr-footer';

interface AppLayoutProps {
  readonly children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-surface-alt">
      <GovbrHeader />
      <main
        id="conteudo-principal"
        role="main"
        className="flex-1 max-w-7xl w-full mx-auto px-6 py-8"
      >
        {children}
      </main>
      <GovbrFooter />
    </div>
  );
}
