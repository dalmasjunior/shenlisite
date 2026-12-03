"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";

const choices = [
  { id: "kungfu", label: "Aula experimental de Kung Fu", channel: "kungfu" },
  { id: "individual", label: "Sessão individual de Naturologia", channel: "naturology" },
  { id: "essential", label: "Plano Essencial", channel: "naturology" },
  { id: "equilibrium", label: "Plano Equilíbrio", channel: "naturology" },
  { id: "vitality", label: "Plano Vitalidade", channel: "naturology" },
];

export function BookingPanel() {
  const [choice, setChoice] = useState(choices[0].id);
  const [location, setLocation] = useState<string>(site.locations[0].id);
  const selected = useMemo(() => choices.find((item) => item.id === choice) ?? choices[0], [choice]);
  const href = selected.channel === "kungfu" ? site.contact.kungFu : site.contact.naturology;
  return (
    <section className="contact-form" aria-labelledby="booking-title">
      <div className="eyebrow">Agendamento sem cadastro</div>
      <h2 className="section-title" id="booking-title" style={{ fontSize: "clamp(33px,4vw,47px)" }}>Escolha por onde começar.</h2>
      <p style={{ color: "var(--stone)", fontSize: 13 }}>Sua seleção direciona você ao canal publicado para esse serviço. Nada é enviado até você conferir e tocar em enviar dentro do WhatsApp.</p>
      <label htmlFor="booking-choice">O que deseja agendar?</label>
      <select id="booking-choice" value={choice} onChange={(e) => setChoice(e.target.value)}>
        {choices.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
      </select>
      <label htmlFor="booking-location">Local de atendimento (quando aplicável)</label>
      <select id="booking-location" value={location} onChange={(e) => setLocation(e.target.value)}>
        {site.locations.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select>
      <a className="btn btn-red" href={href} target="_blank" rel="noreferrer">Continuar para o WhatsApp <ArrowUpRight size={16} /></a>
      <p className="contact-route-note">Canal publicado para {selected.channel === "kungfu" ? "aula experimental de Kung Fu" : "atendimentos e planos de Naturologia"}. O atalho contém o texto de abertura publicado originalmente; informe o plano e local na conversa e revise antes de enviar. Não envie informações médicas ou dados sensíveis pelo site.</p>
    </section>
  );
}
