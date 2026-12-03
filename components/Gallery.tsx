"use client";

import { useEffect, useState } from "react";
import { Image as ImageIcon, X } from "lucide-react";
import { site } from "@/config/site";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const items = site.kungFu.gallery;
  useEffect(() => {
    if (active === null) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setActive(null); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);
  const selected = active === null ? null : items[active];
  return <>
    <div className="gallery-grid">
      {items.map((item, i) => <button className="gallery-card" key={item.id} onClick={() => setActive(i)} aria-label={`${item.title}: ${item.src ? "ampliar fotografia" : "ver informação sobre fotografia pendente"}`}>
        {item.src ? <img className="gallery-image" src={item.src} alt={item.alt} loading="lazy" /> : <span className="gallery-placeholder"><ImageIcon size={29} aria-hidden="true" /><span>Fotografia real autorizada pendente</span><small>Adicionar arquivo aprovado</small></span>}
        <span className="gallery-label">{item.title}</span>
      </button>)}
    </div>
    {selected && <div className="gallery-lightbox" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setActive(null); }}>
      <section className="gallery-modal" role="dialog" aria-modal="true" aria-labelledby="gallery-title">
        <button className="gallery-close" type="button" onClick={() => setActive(null)} aria-label="Fechar visualização"><X size={18} /></button>
        {selected.src ? <img src={selected.src} alt={selected.alt} /> : <div className="gallery-placeholder" style={{ position: "relative", minHeight: 320 }}><ImageIcon size={32} /><span>Fotografia real autorizada pendente</span><small>Esta área será preenchida com uma imagem aprovada pelo professor.</small></div>}
        <p id="gallery-title">{selected.title}</p>
      </section>
    </div>}
  </>;
}
