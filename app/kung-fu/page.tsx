import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowUpRight, Brain, Compass, MoveHorizontal, Shield, Swords } from "lucide-react";
import { site } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { Lineage } from "@/components/Lineage";
import { Gallery } from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Kung Fu Hung Gar em Florianópolis | Lam Ga Hung Kuen",
  description: "Conheça o Lam Ga Hung Kuen, as posturas, o Ma Bu e a linhagem da família Lam com o professor Diego Feng em Florianópolis.",
  openGraph: { type: "website", title: "Lam Ga Hung Kuen — tradição e prática", description: "Kung Fu Hung Gar da linhagem Lam com o professor Diego Feng." },
};

const aspects = [
  { icon: Activity, title: "Posturas e estrutura", text: "Base firme e alinhamento corporal fazem parte do treinamento tradicional." },
  { icon: MoveHorizontal, title: "Coordenação e movimento", text: "Sequências de movimentos combinam deslocamento, estabilidade e controle." },
  { icon: Shield, title: "Defesa pessoal", text: "Princípios de aplicação são estudados como parte do repertório marcial." },
  { icon: Brain, title: "Disciplina e concentração", text: "A prática pede atenção à instrução, ao próprio corpo e à execução." },
  { icon: Swords, title: "Resistência física", text: "O treino desenvolve esforço progressivo, respeitando condição e experiência." },
  { icon: Compass, title: "Tradição da família Lam", text: "A transmissão apresentada por Diego se vincula à família Lam no Hung Gar." },
];

export default function KungFuPage() {
  return <main className="dark-page">
    <section className="page-hero"><div className="wrap page-hero-inner">
      <div className="eyebrow gold">Lam Ga Hung Kuen</div>
      <h1 className="display-title">Uma tradição transmitida através de gerações.</h1>
      <p className="section-lede">Kung Fu Hung Gar praticado e ensinado por Diego Feng, na linhagem da família Lam.</p>
      <div className="btn-row" style={{ marginTop: 30 }}><Link className="btn btn-red" href={site.contact.kungFu} target="_blank" rel="noreferrer">Agendar aula experimental <ArrowUpRight size={15} /></Link><Link className="btn btn-ghost" href="#linhagem">Conhecer a linhagem <ArrowUpRight size={15} /></Link></div>
    </div></section>

    <section className="section-pad dark-section"><div className="wrap">
      <Reveal><div className="eyebrow gold">O estilo</div><h2 className="section-title">Força, estrutura e continuidade.</h2><p className="dark-copy" style={{ maxWidth: 760 }}>O Hung Gar é um estilo tradicional de Kung Fu associado ao sul da China, conhecido por posturas estruturadas e trabalho de resistência. No treinamento, técnicas e formas são estudadas sob orientação, com atenção à postura, à coordenação e à disciplina.</p></Reveal>
      <div className="feature-grid" style={{ marginTop: 42 }}>{aspects.map(({ icon: Icon, title, text }) => <article className="feature-card" key={title}><Icon size={21} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>

    <section className="section-pad" style={{ background: "#171716" }}><div className="wrap story-layout">
      <div className="story-aside">“A linhagem que sigo honra uma tradição marcial transmitida por gerações.”<small>Diego Feng · conforme site original</small></div>
      <div><div className="eyebrow gold">História e narrativa tradicional</div><h2 className="section-title">O que é história — e o que pertence à tradição oral.</h2>
        <p className="dark-copy">A publicação original associa o Hung Gar ao sul da China e conta sua origem por meio de narrativas sobre o Templo Shaolin do Sul e o praticante Hung Hei Gong. Essa origem é apresentada ali como tradição e lenda; não como fato histórico documentado nesta página.</p>
        <p className="dark-copy">Na transmissão relatada pelo professor, a sequência chega à família Lam por Lam Sai Wing e Lam Joh. O contexto aqui preserva a narrativa divulgada por Diego, sem acrescentar datas ou afirmar detalhes não verificados.</p>
      </div>
    </div></section>

    <section className="ma-bu section-pad"><div className="wrap ma-bu-content">
      <div className="ma-bu-mark" aria-label="Caracteres chineses de Ma Bu"><span>馬步</span></div>
      <div><div className="eyebrow gold">Base tradicional</div><h2 className="section-title">Postura do cavaleiro · Ma Bu</h2><p className="dark-copy">A postura baixa e estável é uma referência recorrente no treinamento de Hung Gar. Praticada de forma progressiva e orientada, pode desenvolver percepção de equilíbrio, controle de base, resistência muscular e concentração durante a execução.</p><ul><li>Estabilidade e controle postural</li><li>Resistência muscular progressiva</li><li>Equilíbrio e coordenação</li><li>Atenção à respiração e concentração</li></ul><p className="note">A duração e intensidade do treino devem respeitar a instrução, a condição física e os limites individuais. Não é uma recomendação de prática prolongada nem promessa de resultado médico.</p></div>
    </div></section>

    <section id="linhagem" className="section-pad dark-section"><div className="wrap">
      <Reveal><div className="eyebrow gold">Transmissão marcial</div><h2 className="section-title">A linhagem da família Lam</h2><p className="dark-copy" style={{ maxWidth: 760 }}>Selecione um nome para destacar sua posição na sequência de linhagem apresentada pelo próprio professor. No celular, percorra a sequência horizontalmente.</p></Reveal>
      <Lineage />
    </div></section>

    <section id="galeria" className="section-pad light-section"><div className="wrap">
      <div className="eyebrow">Galeria de treinamento</div><h2 className="section-title">Registros da prática, com autorização.</h2>
      <p className="section-lede">As imagens recuperadas do site original foram incorporadas às seções correspondentes de identidade visual, biografia e Naturologia. Como o conjunto não contém registros identificáveis de treino marcial, estas áreas seguem marcadas para fotografias específicas de prática, formas, eventos e comunidade.</p>
      <div style={{ marginTop: 35 }}><Gallery /></div>
    </div></section>

    <section className="cta-band section-pad-sm"><div className="wrap cta-layout"><div><div className="eyebrow gold">Primeiro passo</div><h2>Conheça o Hung Gar na prática.</h2><p>Converse com Diego sobre a possibilidade de uma aula experimental.</p></div><Link className="btn btn-ink" href={site.contact.kungFu} target="_blank" rel="noreferrer">Agendar aula experimental <ArrowUpRight size={15} /></Link></div></section>
  </main>;
}
