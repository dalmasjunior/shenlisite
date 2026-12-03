import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { site } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Shen Li — Kung Fu e Naturologia em Florianópolis",
  description: "Conheça a trajetória de Diego Feng e os trabalhos de Kung Fu Hung Gar e Naturologia em Florianópolis e São José, Santa Catarina.",
  openGraph: { type: "website", title: "Shen Li — Tradição, disciplina e equilíbrio", description: "Kung Fu Hung Gar da família Lam e Naturologia com Diego Feng." },
};

export default function HomePage() {
  return <main>
    <section className="hero" aria-labelledby="home-title">
      <div className="hero-art" aria-hidden="true"><img src="/images/original/image-1.webp" alt="" fetchPriority="high" /></div>
      <div className="hero-content">
        <div className="hero-overline">Kung Fu Hung Gar · Naturologia</div>
        <div className="hero-brand">Shen Li</div>
        <p className="hero-tagline">{site.tagline}</p>
        <h1 id="home-title">Tradição, disciplina e equilíbrio.</h1>
        <p className="hero-copy">Conheça o trabalho de {site.teacher}, professor de Kung Fu Hung Gar e naturólogo dedicado ao cuidado individualizado e à qualidade de vida.</p>
        <div className="hero-actions">
          <Link className="btn btn-red" href="/kung-fu">Conheça o Kung Fu <ArrowUpRight size={15} /></Link>
          <Link className="btn btn-ghost" href="/contato">Agende seu atendimento <ArrowUpRight size={15} /></Link>
        </div>
      </div>
      <div className="hero-note"><ArrowDown size={13} style={{ verticalAlign: "-3px", marginRight: 6 }} />Explore as duas práticas</div>
      <div className="art-caption">Paisagem editorial ilustrativa · não representa pessoas ou locais reais.</div>
    </section>

    <section className="dual-panel" aria-label="Áreas de atuação">
      <article className="practice-panel kung">
        <span className="panel-number" aria-hidden="true">01</span>
        <div className="eyebrow gold">Arte marcial tradicional</div>
        <h2>Kung Fu<br />Hung Gar</h2>
        <p>Tradição, resistência, disciplina, desenvolvimento físico e defesa pessoal, transmitidos pela linhagem da família Lam.</p>
        <Link className="btn btn-ghost" href="/kung-fu">Conhecer o Hung Gar <ArrowRight size={14} /></Link>
      </article>
      <article className="practice-panel natu">
        <span className="panel-number" aria-hidden="true">02</span>
        <div className="eyebrow">Naturologia</div>
        <h2>Cuidado individualizado</h2>
        <p>Atendimento e práticas integrativas organizadas a partir da conversa, da avaliação e das escolhas da pessoa atendida.</p>
        <Link className="btn btn-ink" href="/naturologia">Conhecer os atendimentos <ArrowRight size={14} /></Link>
      </article>
    </section>

    <section id="sobre" className="bio-section section-pad">
      <div className="wrap bio-layout">
        <Reveal className="bio-copy">
          <div className="eyebrow">Sobre Diego Feng</div>
          <h2 className="section-title">Uma trajetória entre prática, estudo e tradição.</h2>
          <p>{site.bio.introduction}</p>
          <p>{site.bio.story}</p>
          <p>{site.bio.china}</p>
          <Link className="btn btn-outline" href="/contato">Fale com Diego <MoveUpRight size={14} /></Link>
        </Reveal>
        <div>
          <figure className="teacher-portrait">
            <img src={site.originalAssets.portrait.src} alt={site.originalAssets.portrait.alt} loading="lazy" />
            <figcaption>Diego Feng · professor de Kung Fu Hung Gar e naturólogo</figcaption>
          </figure>
          <div className="eyebrow">Percurso profissional</div>
          <div className="timeline" style={{ marginTop: 26 }}>
            {site.bio.education.map((item) => <Reveal key={item.year} className="timeline-item"><time>{item.year}</time><p>{item.label}</p></Reveal>)}
          </div>
          <p className="confirmation-note">A pós-graduação em Tuina e Fitoterapia Chinesa é apresentada como em andamento, conforme o site original. As demais formações são descritas sem ampliar credenciais.</p>
        </div>
      </div>
    </section>

    <section className="stamp-strip">
      <div className="wrap stamp-inner"><strong>Disciplina no movimento. Presença no cuidado.</strong><span>Florianópolis · São José · Santa Catarina</span></div>
    </section>

    <section className="section-pad">
      <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 30, alignItems: "end" }}>
        <Reveal>
          <div className="eyebrow">Encontre seu caminho</div>
          <h2 className="section-title">Conheça cada prática no seu tempo.</h2>
          <p className="section-lede">Informações sobre os ensinamentos e serviços, locais e formas de contato em um só lugar.</p>
        </Reveal>
        <Link href="/contato" className="btn btn-red">Ver opções de contato <ArrowUpRight size={15} /></Link>
      </div>
    </section>
  </main>;
}
