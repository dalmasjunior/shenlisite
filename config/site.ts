export const site = {
  name: "Shen Li",
  tagline: "A força da essência.",
  teacher: "Diego Feng",
  locale: "pt-BR",
  // Set NEXT_PUBLIC_SITE_URL to the confirmed public domain only; never use a Preview URL.
  publicOrigin: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "",
  demoMode: true,
  contact: {
    kungFu: "https://wa.link/5vuxe3",
    naturology: "https://wa.link/jok6cf",
    whatsappLabel: "Agendamento pelo WhatsApp",
    // Number ownership and permission for custom messages have not been confirmed.
    phoneNumber: "",
    destinationsConfirmed: false,
  },
  confirmation: {
    prices: false,
    locations: false,
    homeVisits: false,
    photoPermissions: false,
    socialAccounts: false,
    publicationIndexing: false,
  },
  hero: {
    image: "/manus-storage/public/async-images/reWkcvnLhQ60TCkJB8ZeGl/image-1.webp",
    imageAlt: "Ilustração artística em tinta de montanhas chinesas e uma silhueta marcial simbólica; não representa o professor nem a escola.",
  },
  originalAssets: {
    brand: { src: "/images/original/original-01.png", alt: "Marca Shen Li original em vermelho, com dragão ilustrado, caracteres chineses e a assinatura A força da essência." },
    portrait: { src: "/images/original/original-05.png", alt: "Retrato de Diego Feng com os braços cruzados diante de um fundo vermelho com motivos orientais." },
  },
  bio: {
    introduction: "Sou Diego Feng, naturólogo formado pela UNISUL em 2014. Pratico Kung Fu Hung Gar desde 2004 e me tornei professor em 2016, ensinando com base nos princípios da família Lam.",
    story: "Desde jovem, o cuidado natural praticado em família despertou meu interesse por abordagens que consideram a individualidade. O encontro com o Kung Fu acrescentou disciplina e equilíbrio à minha trajetória e contribuiu para minha escolha pela Naturologia.",
    china: "Minha jornada também me levou à China, onde pude aprofundar conhecimentos e vivenciar aspectos culturais ligados à tradição que estudo e ensino.",
    education: [
      { year: "2004", label: "Início da prática de Kung Fu Hung Gar." },
      { year: "2014", label: "Formação em Naturologia pela UNISUL." },
      { year: "2016", label: "Formação como professor de Kung Fu pelo Mestre Gilberto Giovani." },
      { year: "ETOSP", label: "Especialização em Acupuntura pela Escola de Terapias Orientais de São Paulo." },
      { year: "EBRAMEC", label: "Pós-graduação em Tuina e Fitoterapia Chinesa — em andamento, conforme a publicação original." },
      { year: "China", label: "Experiência de aprofundamento cultural e profissional na China; sem datas publicadas." },
    ],
  },
  kungFu: {
    lineage: ["Hung Hei Gong", "Lok Ah Choi", "Wong Tai", "Wong Kai Ying", "Wong Fei Hung", "Lam Sai Wing", "Lam Joh", "Lam Chun Sing", "Gilberto Giovani", "Diego Feng"],
    gallery: [
      { id: "treino", title: "Treinamentos", src: "", alt: "Fotografia autorizada de treinamento — adicionar imagem." },
      { id: "formas", title: "Formas tradicionais", src: "", alt: "Fotografia autorizada de forma tradicional — adicionar imagem." },
      { id: "posturas", title: "Posturas", src: "", alt: "Fotografia autorizada de postura — adicionar imagem." },
      { id: "eventos", title: "Eventos", src: "", alt: "Fotografia autorizada de evento — adicionar imagem." },
      { id: "viagens", title: "Viagens", src: "", alt: "Fotografia autorizada de viagem — adicionar imagem." },
      { id: "comunidade", title: "Professor e alunos", src: "", alt: "Fotografia autorizada do professor e alunos — adicionar imagem." },
    ],
  },
  services: [
    { id: "acupuntura", name: "Acupuntura", enabled: true, description: "Prática integrativa com estímulos em pontos selecionados a partir da conversa e da avaliação individual." },
    { id: "massoterapia", name: "Massoterapia chinesa e japonesa", enabled: true, description: "Técnicas manuais tradicionais, escolhidas de acordo com as preferências e o contexto de cada atendimento." },
    { id: "reflexologia", name: "Reflexologia podal", enabled: true, description: "Abordagem manual que trabalha regiões dos pés em um contexto de cuidado integrativo." },
    { id: "florais", name: "Florais de Bach", enabled: true, description: "Essências florais apresentadas como prática complementar, conversada com a pessoa atendida." },
    { id: "auriculoterapia", name: "Auriculoterapia", enabled: true, description: "Estímulo de pontos da orelha, selecionados após conversa e avaliação individual." },
    { id: "ventosaterapia", name: "Ventosaterapia", enabled: true, description: "Técnica integrativa com copos de sucção, cuja indicação e aplicação são conversadas previamente." },
    { id: "moxabustao", name: "Moxabustão", enabled: true, description: "Técnica tradicional com calor aplicado de forma localizada, considerando conforto e segurança." },
  ],
  steps: ["Conversa inicial", "Avaliação individual", "Orientações sobre saúde e qualidade de vida", "Aplicação das técnicas selecionadas", "Acompanhamento e avaliação da evolução"],
  plans: [
    { id: "essencial", name: "Essencial", sessions: 1, price: 209, perSession: 209, validity: "Atendimento individualizado", featured: false },
    { id: "equilibrio", name: "Equilíbrio", sessions: 4, price: 650, perSession: 162.5, validity: "45 dias após a primeira sessão", featured: true },
    { id: "vitalidade", name: "Vitalidade", sessions: 8, price: 1200, perSession: 150, validity: "80 dias após a primeira sessão", featured: false },
  ],
  locations: [
    { id: "iccbrasilchina", name: "Instituto Ciência e Cultura Brasil-China", address: "Rua Sidney Nocetti, 62 — Agronômica, Florianópolis, SC", mapQuery: "Instituto Ciência e Cultura Brasil-China Rua Sidney Nocetti 62 Florianópolis SC", type: "Presencial" },
    { id: "haizen", name: "Hai Zen Terapias Spa Oriental", address: "Centro Empresarial Orlando Odilio Koerich — Kobrasol, São José, SC", mapQuery: "Centro Empresarial Orlando Odilio Koerich Kobrasol São José SC", type: "Presencial" },
    { id: "domicilio", name: "Atendimento domiciliar", address: "Disponibilidade e região mediante agendamento.", mapQuery: "", type: "Mediante agendamento" },
  ],
  socialLinks: [] as { name: string; url: string }[],
} as const;

export const formatBRL = (value: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 }).format(value);
