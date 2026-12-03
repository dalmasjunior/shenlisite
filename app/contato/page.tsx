import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { BookingPanel } from "@/components/BookingPanel";

export const metadata: Metadata = {
  title: "Contato e agendamento | Shen Li",
  description: "Escolha uma aula experimental de Kung Fu ou um atendimento de Naturologia com Diego Feng. Confira os locais publicados em Florianópolis e São José.",
  openGraph: { type: "website", title: "Contato e agendamento — Shen Li", description: "Canais de agendamento e locais de atendimento com Diego Feng." },
};

export default function ContactPage() {
  return <main>
    <section className="page-hero" style={{ color: "var(--ink)", background: "linear-gradient(115deg,#e9e0d1,#f5f0e6 62%,#eee5d7)" }}>
      <div className="wrap page-hero-inner"><div className="eyebrow">Contato e agendamento</div><h1 className="display-title">Escolha uma prática. Comece por uma conversa.</h1><p className="section-lede">Sem cadastro e sem formulário médico. O site direciona ao canal de WhatsApp publicado para cada área de atuação.</p></div>
    </section>
    <section className="section-pad"><div className="wrap">
      <div className="contact-form" style={{ maxWidth: 860 }}><BookingPanel /></div>
      <div style={{ marginTop: 70 }}><div className="eyebrow">Locais de atendimento</div><h2 className="section-title">Encontre um local conveniente.</h2><p className="section-lede">Os locais e a disponibilidade abaixo são informativos e precisam ser confirmados pelo professor antes da divulgação definitiva.</p>
        <div className="location-grid">{site.locations.map((location) => {
          const map = location.mapQuery ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapQuery)}` : undefined;
          return <article className="location-card" key={location.id}><MapPin size={21} color="var(--red)" aria-hidden="true" /><span className="location-kind">{location.type}</span><h3>{location.name}</h3><p>{location.address}</p>{map ? <a className="btn btn-outline" href={map} target="_blank" rel="noreferrer">Traçar rota <ArrowUpRight size={14} /></a> : <span className="confirmation-note">Confirme região e disponibilidade ao agendar.</span>}</article>;
        })}</div>
        <p className="disclaimer">Os links para mapas fazem uma busca textual nos mapas; confirme o endereço exato antes de iniciar o deslocamento. Não foi incorporado mapa com chave de API paga.</p>
      </div>
      <div className="stamp-strip" style={{ marginTop: 65 }}><div className="wrap stamp-inner"><strong>Sem pressa. Sem promessa. Com atenção à conversa.</strong><Link className="btn btn-ink" href="/">Voltar ao início <ArrowUpRight size={15} /></Link></div></div>
    </div></section>
  </main>;
}
