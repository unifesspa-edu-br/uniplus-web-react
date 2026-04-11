interface GovbrFooterProps {
  readonly instituicao?: string;
}

export function GovbrFooter({ instituicao = 'Unifesspa' }: GovbrFooterProps) {
  return (
    <footer className="govbr-footer" role="contentinfo">
      <div className="govbr-footer__container">
        <div className="govbr-footer__info">
          <p className="govbr-footer__instituicao">{instituicao}</p>
          <p className="govbr-footer__texto">
            Universidade Federal do Sul e Sudeste do Pará — Centro de Processos Seletivos (CEPS)
          </p>
        </div>
        <div className="govbr-footer__links">
          <a
            href="https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/acessibilidade-digital"
            target="_blank"
            rel="noopener noreferrer"
            className="govbr-footer__link"
          >
            Acessibilidade
          </a>
        </div>
      </div>
    </footer>
  );
}
