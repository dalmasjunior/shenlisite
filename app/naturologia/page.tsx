import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowUpRight, Flower2, HandHeart, Leaf, MoveUpRight, Waves } from "lucide-react";
import { site } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { PlanCards } from "@/components/PlanCards";

export const metadata: Metadata = {
  title: "Naturologia em Florianópolis | Diego Feng",
  description: "Conheça os atendimentos individuais e as práticas integrativas com o naturólogo Diego Feng em Florianópolis e São José, SC.",
  openGraph: { type: "website", title: "Naturologia e cuidado individualizado", description: "Práticas integrativas e atendimento individual com Diego Feng." },
};

const serviceIcons = [Activity, HandHeart, Waves, Flower2, Activity, Waves, Leaf];
const stepDescriptions = [
  "Conversar sobre o motivo do contato e o que você espera do atendimento.",
  "Compreender a história e as necessidades individuais para organizar a conversa.",
  "Compartilhar orientações gerais sobre saúde e qualidade de vida.",
  "Combinar as técnicas que fazem sentido para aquela sessão.",
  "Revisar a experiência e conversar sobre próximos passos, se houver.",
];

export default function NaturologiaPage() {
  const services = site.services.filter((service) => service.enabled);
  return <main>
    <section className="page-hero" style={{ color: "var(--ink)", background: "radial-gradient(ellipse at 85% 0%,rgba(196,162,101,.2),transparent 40%),linear-gradient(120deg,#f5f0e6,#e9e0d1)" }}>
      <div className="wrap page-hero-inner"><div className="eyebrow">Naturologia · Florianópolis e São José</div><h1 className="display-title">Cuidado individualizado, construído em conversa.</h1>
        <p className="section-lede">Uma abordagem integrativa conduzida por Diego Feng, naturólogo formado pela UNISUL em 2014, com escuta, avaliação individual e escolha compartilhada das técnicas.</p>
        <div className="btn-row" style={{ marginTop: 30 }}><Link className="btn btn-red" href="/contato">Agendar atendimento <ArrowUpRight size={15} /></Link><Link className="btn btn-outline" href="#servicos">Conhecer as práticas <ArrowUpRight size={15} /></Link></div>
      </div>
    </section>

    <section id="servicos" className="section-pad"><div className="wrap">
      <Reveal><div className="eyebrow">Práticas disponíveis</div><h2 className="section-title">Técnicas escolhidas com você.</h2><p className="section-lede">As opções são apresentadas para informação. A escolha de técnica é conversada durante o atendimento, considerando preferências e contexto individuais.</p></Reveal>
      <div className="service-grid">{services.map((service, index) => { const Icon = serviceIcons[index % serviceIcons.length]; return <Reveal key={service.id} className="service-card"><span className="service-icon"><Icon size={19} aria-hidden="true" /></span><div><h3>{service.name}</h3><p>{service.description}</p></div></Reveal>; })}</div>
      <p className="disclaimer" style={{ marginTop: 24 }}>As práticas descritas são integrativas e não constituem diagnóstico nem substituem consulta, tratamento ou orientação de profissionais de saúde. Nenhum resultado é garantido. A possibilidade de aplicação de cada técnica é conversada individualmente.</p>
    </div></section>

    <section className="section-pad" style={{ background: "#eae3d7" }}><div className="wrap">
      <div className="eyebrow">Como funciona</div><h2 className="section-title">Cinco etapas, uma conversa de cada vez.</h2>
      <div className="steps-grid">{site.steps.map((step, index) => <Reveal key={step} className="step-card"><span>0{index + 1}</span><h3>{step}</h3><p>{stepDescriptions[index]}</p></Reveal>)}</div>
    </div></section>

    <section id="planos" className="section-pad"><div className="wrap">
      <div className="eyebrow">Planos de atendimento</div><h2 className="section-title">Opções para diferentes ritmos.</h2><p className="section-lede">Os valores e condições abaixo reproduzem o que estava publicado originalmente. Precisam de confirmação antes de serem divulgados como vigentes.</p>
      <PlanCards />
    </div></section>

    <section className="cta-band section-pad-sm"><div className="wrap cta-layout"><div><div className="eyebrow gold">Converse com Diego</div><h2>Uma primeira conversa pode orientar o próximo passo.</h2><p>Fale pelo canal publicado para atendimentos de Naturologia.</p></div><Link className="btn btn-ink" href={site.contact.naturology} target="_blank" rel="noreferrer">Agendar pelo WhatsApp <MoveUpRight size={15} /></Link></div></section>
  </main>;
}
