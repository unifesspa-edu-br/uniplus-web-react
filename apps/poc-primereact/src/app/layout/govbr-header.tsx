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
        <div className="max-w-6xl mx-auto px-4 py-1.5 flex items-center gap-3 text-xs">
          {/* Logo Gov.br — SVG inline para evitar dependência de URL externa */}
          <svg
            width="32"
            height="16"
            viewBox="0 0 180 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            role="img"
          >
            <rect width="180" height="80" rx="4" fill="#1351B4" />
            <text x="90" y="48" textAnchor="middle" fill="white" fontSize="28" fontWeight="700" fontFamily="sans-serif">
              gov.br
            </text>
          </svg>
          <span className="font-medium">Governo Federal</span>
        </div>
      </div>

      {/* Barra institucional */}
      <div className="bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <p className="text-xs opacity-80 mb-0.5 m-0">Unifesspa</p>
          <h1 className="text-lg font-semibold m-0">
            Sistema Unificado CEPS — Inscrição
          </h1>
        </div>
      </div>
    </header>
  );
}
