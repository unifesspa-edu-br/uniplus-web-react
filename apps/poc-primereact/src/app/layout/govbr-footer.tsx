export function GovbrFooter() {
  return (
    <footer role="contentinfo" className="bg-surface-dark text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div>
            <p className="font-semibold text-sm">
              Universidade Federal do Sul e Sudeste do Pará
            </p>
            <p className="text-xs opacity-80 mt-1">
              Centro de Processos Seletivos (CEPS)
            </p>
          </div>
          <div className="flex gap-4 text-xs">
            <a
              href="https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/acessibilidade-digital"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline focus-govbr rounded px-1"
            >
              Acessibilidade
            </a>
            <a
              href="https://unifesspa.edu.br"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline focus-govbr rounded px-1"
            >
              Unifesspa
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
