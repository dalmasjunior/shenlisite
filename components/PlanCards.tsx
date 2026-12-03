import { ArrowUpRight, Check } from "lucide-react";
import { site, formatBRL } from "@/config/site";

export function PlanCards() {
  return <>
    <div className="plan-grid">
      {site.plans.map((plan) => <article className={`plan-card${plan.featured ? " featured" : ""}`} key={plan.id}>
        <span className="plan-tag">{plan.featured ? "Acompanhamento" : "Atendimento"}</span>
        <h3>{plan.name}</h3>
        <span className="plan-sessions">{plan.sessions} {plan.sessions === 1 ? "sessão" : "sessões"}</span>
        <div className="plan-price">{formatBRL(plan.price)}</div>
        {plan.sessions > 1 && <div className="plan-per">{formatBRL(plan.perSession)} por sessão</div>}
        <div className="plan-meta"><Check size={14} style={{ verticalAlign: "-2px", color: "var(--red)", marginRight: 6 }} />{plan.validity}</div>
        <a className="btn btn-outline" href={site.contact.naturology} target="_blank" rel="noreferrer">Agendar este plano <ArrowUpRight size={14} /></a>
      </article>)}
    </div>
    <p className="confirmation-note">Valores publicados originalmente para pagamento à vista. Preços e condições precisam ser confirmados pelo professor antes da publicação definitiva. Planos e disponibilidade podem mudar.</p>
  </>;
}
