interface GovbrHeaderProps {
  readonly titulo: string;
  readonly subtitulo?: string;
  readonly assinatura?: string;
}

export function GovbrHeader({ titulo, subtitulo, assinatura = 'Unifesspa' }: GovbrHeaderProps) {
  return (
    <header className="govbr-header" role="banner">
      <div className="govbr-header__barra-governo">
        <div className="govbr-header__container">
          <span className="govbr-header__logo-governo" aria-label="Governo Federal">
            🇧🇷
          </span>
          <span className="govbr-header__texto-governo">Governo Federal</span>
        </div>
      </div>
      <div className="govbr-header__barra-institucional">
        <div className="govbr-header__container">
          <div className="govbr-header__identificacao">
            <span className="govbr-header__assinatura">{assinatura}</span>
            <h1 className="govbr-header__titulo">{titulo}</h1>
            {subtitulo && <p className="govbr-header__subtitulo">{subtitulo}</p>}
          </div>
        </div>
      </div>
    </header>
  );
}
