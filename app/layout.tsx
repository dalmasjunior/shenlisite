import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/config/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export const metadata: Metadata = {
  title: { default: "Shen Li — A força da essência", template: "%s | Shen Li" },
  description: "Conheça o trabalho de Diego Feng: Kung Fu Hung Gar da família Lam e Naturologia em Florianópolis e São José, Santa Catarina.",
  keywords: ["Kung Fu em Florianópolis", "Kung Fu Hung Gar em Santa Catarina", "Kung Fu tradicional", "Diego Feng", "Shen Li", "Naturologia em Florianópolis", "Acupuntura em São José", "Massoterapia chinesa"],
  robots: { index: !site.demoMode && site.confirmation.publicationIndexing, follow: !site.demoMode && site.confirmation.publicationIndexing },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Shen Li",
    title: "Shen Li — A força da essência",
    description: "Tradição, disciplina e equilíbrio. Conheça o trabalho de Diego Feng em Kung Fu Hung Gar e Naturologia.",
    ...(site.publicOrigin ? { url: new URL("/", site.publicOrigin).toString(), images: [new URL(site.hero.image, site.publicOrigin).toString()] } : {}),
  },
  twitter: { card: "summary_large_image", title: "Shen Li — A força da essência", description: "Tradição, disciplina e equilíbrio com Diego Feng.", ...(site.publicOrigin ? { images: [new URL(site.hero.image, site.publicOrigin).toString()] } : {}) },
  ...(site.publicOrigin ? { alternates: { canonical: site.publicOrigin } } : {}),
  ...(site.publicOrigin ? { metadataBase: new URL(site.publicOrigin) } : {}),
};

export const viewport: Viewport = { themeColor: "#141414", width: "device-width", initialScale: 1 };

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.teacher,
  jobTitle: "Naturólogo e professor de Kung Fu Hung Gar",
  worksFor: { "@type": "Organization", name: site.name },
  knowsAbout: ["Kung Fu Hung Gar", "Naturologia", "Acupuntura", "Massoterapia chinesa e japonesa"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
        <SiteHeader />
        <div id="conteudo">{children}</div>
        <SiteFooter />
        <WhatsAppFab />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
