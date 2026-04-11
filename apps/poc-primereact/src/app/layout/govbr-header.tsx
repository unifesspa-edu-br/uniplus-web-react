export function GovbrHeader() {
  return (
    <header role="banner">
      {/* Skip link — visível apenas com focus */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:text-sm focus-govbr"
      >
        Pular para conteúdo principal
      </a>

      {/* Barra do Governo Federal */}
      <div className="bg-surface-dark text-white">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center gap-3 text-xs">
          <svg
            width="42"
            height="18"
            viewBox="0 0 180 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect width="180" height="80" rx="6" fill="#1351B4" />
            <text x="90" y="50" textAnchor="middle" fill="white" fontSize="30" fontWeight="700" fontFamily="sans-serif">
              gov.br
            </text>
          </svg>
          <span className="font-semibold tracking-wider uppercase text-[11px]">Governo Federal</span>
        </div>
      </div>

      {/* Barra institucional */}
      <div className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold m-0">Sistema Unificado CEPS</h1>
            <p className="text-xs opacity-80 m-0 mt-0.5">
              Universidade Federal do Sul e Sudeste do Pará
            </p>
          </div>
          <nav aria-label="Navegação principal" className="flex items-center gap-6">
            <a href="/" className="text-white text-sm hover:underline focus-govbr rounded px-1">
              Início
            </a>
            <a href="/" className="text-white text-sm hover:underline focus-govbr rounded px-1">
              Processos
            </a>
            <a href="/" className="text-white text-sm hover:underline focus-govbr rounded px-1">
              Ajuda
            </a>
            <button
              type="button"
              aria-label="Buscar"
              className="text-white hover:opacity-80 focus-govbr rounded p-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            <a
              href="/"
              className="flex items-center gap-2 border border-white rounded-full px-4 py-1.5 text-sm text-white hover:bg-white/10 focus-govbr transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Entrar
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
