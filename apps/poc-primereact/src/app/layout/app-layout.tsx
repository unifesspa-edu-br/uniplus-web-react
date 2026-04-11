import { type ReactNode } from 'react';
import { GovbrHeader } from './govbr-header';
import { GovbrFooter } from './govbr-footer';

interface AppLayoutProps {
  readonly children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-2">
      <GovbrHeader />
      <main
        id="conteudo-principal"
        role="main"
        className="flex-1 max-w-screen-xl w-full mx-auto px-[24px] py-[32px]"
      >
        {children}
      </main>
      <GovbrFooter />
    </div>
  );
}
