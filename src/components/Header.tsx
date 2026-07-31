import Script from "next/script";
import { Logo } from "./Logo";

const WHATSAPP = "https://wa.me/5511985702178";

const links = [
  { href: "#topo", label: "Início" },
  { href: "#servicos", label: "Serviços" },
  { href: "#obras", label: "Obras" },
  { href: "#publicas", label: "Obras públicas" },
  { href: "#contato", label: "Contato" },
];

/**
 * Mobile menu = native <details>/<summary>.
 * No React state / onClick — works on iPhone even if JS hydration fails.
 */
export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#topo" className="site-header__brand">
          <Logo size="nav" priority />
        </a>

        <nav className="site-header__desktop" aria-label="Principal">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="site-header__link">
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary site-header__wa"
          >
            WhatsApp
          </a>
        </nav>

        <details className="site-header__mobile">
          <summary className="site-header__burger">
            <span className="site-header__burger-label">Menu</span>
            <span className="site-header__burger-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </summary>

          <div className="site-header__panel">
            <p className="site-header__panel-title">Navegação</p>
            <nav className="site-header__panel-nav" aria-label="Mobile">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="site-header__panel-link"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="site-header__panel-actions">
              <a href="#obras" className="btn-secondary site-header__panel-cta">
                Ver obras →
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary site-header__panel-cta"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </details>
      </div>

      <Script id="komar-close-menu" strategy="afterInteractive">{`
        document.addEventListener("click", function (e) {
          var a = e.target && e.target.closest && e.target.closest(".site-header__panel a");
          if (!a) return;
          var d = a.closest("details");
          if (d) d.open = false;
        });
      `}</Script>
    </header>
  );
}
