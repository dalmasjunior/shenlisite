"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const items = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Kung Fu", href: "/kung-fu" },
  { label: "Naturologia", href: "/naturologia" },
  { label: "Planos", href: "/naturologia#planos" },
  { label: "Galeria", href: "/kung-fu#galeria" },
  { label: "Contato", href: "/contato" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);
  const navList = (mobile = false) => (
    <ul>
      {items.map((item) => {
        const active = item.href === pathname;
        return <li key={item.label}><Link href={item.href} aria-current={active ? "page" : undefined} onClick={close}>{item.label}</Link></li>;
      })}
    </ul>
  );

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand-lockup" aria-label="Shen Li — início">
          <span className="brand-seal" aria-hidden="true"><span>力</span></span>
          <span className="brand-type"><strong>SHEN LI</strong><small>A força da essência</small></span>
        </Link>
        <nav className="desktop-nav nav-links" aria-label="Navegação principal">{navList()}</nav>
        <Link className="header-book btn btn-red" href="/contato">Agendar <span aria-hidden="true">↗</span></Link>
        <button className="menu-toggle" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {open && <nav className="mobile-menu" id="mobile-navigation" aria-label="Navegação móvel">{navList(true)}<Link className="btn btn-red" href="/contato" onClick={close}>Agendar um atendimento <span aria-hidden="true">↗</span></Link></nav>}
    </header>
  );
}
