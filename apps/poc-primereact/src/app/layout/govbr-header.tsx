import { useState } from 'react';

export function GovbrHeader() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header role="banner">
      {/* Skip link — visível apenas com focus */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:text-[12.8px] focus-govbr"
      >
        Pular para conteúdo principal
      </a>

      {/* Barra do Governo Federal */}
      <div className="bg-[var(--color-primary-darkest)] text-white py-[4px]">
        <div className="max-w-screen-xl mx-auto px-[24px] flex items-center gap-3">
          <svg
            width="42"
            height="18"
            viewBox="0 0 42 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <text x="0" y="14" fill="white" fontSize="14" fontWeight="700" fontFamily="sans-serif">
              gov
            </text>
            <text x="24" y="14" fill="#FFCD07" fontSize="14" fontWeight="700" fontFamily="sans-serif">
              .br
            </text>
          </svg>
          <span className="font-semibold tracking-wide uppercase text-[11.2px]">
            GOVERNO FEDERAL
          </span>
        </div>
      </div>

      {/* Header principal */}
      <div className="bg-primary text-white py-[12px] px-[24px] shadow-md">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between">
          {/* Esquerda — título */}
          <div>
            <h1 className="text-[20px] font-bold m-0">Sistema Unificado CEPS</h1>
            <p className="text-[11.2px] opacity-80 m-0 mt-0.5">
              Universidade Federal do Sul e Sudeste do Pará
            </p>
          </div>

          {/* Direita desktop */}
          <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-6">
            <a href="/" className="text-white text-[12.8px] font-medium hover:underline focus-govbr rounded px-1">
              Início
            </a>
            <a href="/" className="text-white text-[12.8px] font-medium hover:underline focus-govbr rounded px-1">
              Processos
            </a>
            <a href="/" className="text-white text-[12.8px] font-medium hover:underline focus-govbr rounded px-1">
              Ajuda
            </a>
            <button
              type="button"
              aria-label="Buscar"
              className="w-8 h-8 flex items-center justify-center text-white hover:opacity-80 focus-govbr rounded"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            <a
              href="/"
              className="flex items-center gap-2 border border-white rounded-full px-4 py-1.5 text-[12.8px] text-white hover:bg-white/10 focus-govbr transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Entrar
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
            className="md:hidden w-8 h-8 flex items-center justify-center text-white hover:opacity-80 focus-govbr rounded"
            onClick={() => setMenuAberto(!menuAberto)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {menuAberto ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Menu mobile vertical */}
        {menuAberto && (
          <nav
            aria-label="Menu mobile"
            className="md:hidden max-w-screen-xl mx-auto mt-3 flex flex-col gap-2 pb-3"
          >
            <a href="/" className="text-white text-[12.8px] font-medium hover:underline focus-govbr rounded px-1 py-2">
              Início
            </a>
            <a href="/" className="text-white text-[12.8px] font-medium hover:underline focus-govbr rounded px-1 py-2">
              Processos
            </a>
            <a href="/" className="text-white text-[12.8px] font-medium hover:underline focus-govbr rounded px-1 py-2">
              Ajuda
            </a>
            <a
              href="/"
              className="flex items-center gap-2 border border-white rounded-full px-4 py-1.5 text-[12.8px] text-white hover:bg-white/10 focus-govbr transition-colors w-fit"
            >
              Entrar
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
