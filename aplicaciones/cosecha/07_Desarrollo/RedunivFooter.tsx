import "./reduniv-footer.css";

type FooterLink = { label: string; href: string };
type RedunivFooterProps = {
  /** Optional support/legal links. Only pass real, available destinations. */
  links?: readonly FooterLink[];
  /** Pass a year from the server if the layout needs fully deterministic output. */
  year?: number;
};

/** Institutional footer — same markup, colors and logo across all apps. */
export default function RedunivFooter({
  links = [],
  year = new Date().getFullYear(),
}: RedunivFooterProps) {
  return (
    <footer className="reduniv-footer">
      <div className="rf-container">
        <div className="rf-main">
          <div className="rf-identity">
            <a className="rf-logo" href="https://reduniv.edu.cu/" aria-label="Portal institucional de Reduniv">
              <img src="/reduniv/logo-oficial.png" alt="Reduniv" width={1178} height={481} />
            </a>
            <div>
              <p className="rf-name">Red Nacional de Investigación y Educación de Avanzada (Reduniv)</p>
              <p className="rf-affiliation">del Ministerio de Educación Superior, Ciencia e Innovación</p>
            </div>
          </div>
          <nav className="rf-nav" aria-label="Enlaces institucionales">
            <p className="rf-nav-title">Enlaces institucionales</p>
            <a href="https://reduniv.edu.cu/">Portal Reduniv</a>
            <a href="https://mes.gob.cu/">Portal del Ministerio</a>
          </nav>
        </div>
        <div className="rf-bottom">
          <p>© {year} Reduniv</p>
          {links.length > 0 && (
            <nav className="rf-legal" aria-label="Información y soporte de la aplicación">
              {links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
}
