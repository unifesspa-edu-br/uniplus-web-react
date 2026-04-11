export function GovbrHeader() {
  return (
    <header role="banner">
      {/* Barra do Governo Federal */}
      <div className="bg-surface-dark text-white">
        <div className="max-w-6xl mx-auto px-4 py-1 flex items-center gap-2 text-xs">
          <img
            src="https://www.gov.br/ds/assets/img/govbr-logo-small.png"
            alt="Logo do Governo Federal do Brasil"
            className="h-4"
            loading="eager"
          />
          <span>Governo Federal</span>
        </div>
      </div>

      {/* Barra institucional */}
      <div className="bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs opacity-80 mb-0.5">Unifesspa</p>
            <h1 className="text-lg font-semibold m-0">
              Sistema Unificado CEPS — Inscrição
            </h1>
          </div>
          <nav aria-label="Navegação principal">
            <a
              href="#conteudo-principal"
              className="text-white text-sm underline focus-govbr rounded px-2 py-1"
            >
              Pular para conteúdo
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
