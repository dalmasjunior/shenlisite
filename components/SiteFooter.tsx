import Link from "next/link";
import { site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand-lockup footer-brand-lockup" aria-label="Shen Li — início">
              <img className="footer-original-mark" src={site.originalAssets.brand.src} alt={site.originalAssets.brand.alt} />
              <span className="brand-type"><strong>SHEN LI</strong><small>A força da essência</small></span>
            </Link>
            <p className="footer-brand-copy">Tradição, disciplina e equilíbrio no trabalho de Diego Feng com Kung Fu Hung Gar e Naturologia.</p>
            {site.socialLinks.length > 0 && <ul className="footer-links" aria-label="Redes sociais">{site.socialLinks.map((social) => <li key={social.name}><a href={social.url} target="_blank" rel="noreferrer">{social.name} ↗</a></li>)}</ul>}
          </div>
          <div>
            <div className="footer-heading">Explore</div>
            <ul className="footer-links">
              <li><Link href="/">Início</Link></li><li><Link href="/#sobre">Sobre Diego</Link></li>
              <li><Link href="/kung-fu">Kung Fu Hung Gar</Link></li><li><Link href="/naturologia">Naturologia</Link></li>
              <li><Link href="/naturologia#planos">Planos</Link></li><li><Link href="/kung-fu#galeria">Galeria</Link></li>
              <li><Link href="/contato">Contato e agendamento</Link></li><li><Link href="/privacidade">Privacidade</Link></li>
            </ul>
          </div>
          <div>
            <div className="footer-heading">Atendimento</div>
            <ul className="footer-locations">
              {site.locations.map((location) => <li key={location.id}><strong>{location.name}</strong>{location.address}</li>)}
            </ul>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Shen Li · {site.teacher}</span><span>Valores, endereços e disponibilidade sujeitos à confirmação antes da publicação.</span></div>
      </div>
    </footer>
  );
}
