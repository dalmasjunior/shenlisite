import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacidade",
  description: "Informações sobre dados, links externos e privacidade no site Shen Li.",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return <main className="page-end">
    <section className="page-hero" style={{ color: "var(--ink)", background: "#eee7da" }}><div className="wrap page-hero-inner"><div className="eyebrow">Shen Li · Privacidade</div><h1 className="display-title">Um site informativo, sem formulário de saúde.</h1><p className="section-lede">Última atualização: 3 de dezembro de 2026.</p></div></section>
    <section className="section-pad"><div className="wrap privacy-copy">
      <p>Esta página descreve como esta versão do site Shen Li funciona. O site apresenta informações públicas sobre o trabalho de {site.teacher} e não possui conta, cadastro, formulário de agendamento ou pagamento online.</p>
      <h2>Dados informados no site</h2><p>O site não pede, recebe ou armazena por formulário informações pessoais, médicas, de saúde ou de contato. A escolha de uma opção de agendamento permanece no navegador até que você decida abrir um link externo.</p>
      <h2>Links de terceiros</h2><p>Ao escolher o WhatsApp ou mapas, você sai deste site e passa a utilizar um serviço de terceiros, sujeito às próprias políticas e condições. A conversa ocorre diretamente no canal externo selecionado. Evite enviar dados médicos ou informações sensíveis sem necessidade.</p>
      <h2>Cookies e métricas</h2><p>Esta demonstração não implementa cookies próprios de login, publicidade ou medição de comportamento. A hospedagem ou o navegador ainda podem processar informações técnicas necessárias à entrega do site, segundo suas políticas aplicáveis.</p>
      <h2>Atualizações</h2><p>Esta política poderá ser revista quando os canais, a hospedagem ou as funcionalidades do site mudarem. Antes da publicação definitiva, o professor deve conferir o texto e confirmar as práticas de privacidade da plataforma escolhida.</p>
    </div></section>
  </main>;
}
