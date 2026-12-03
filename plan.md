# Plano de implementação — Shen Li

## Escopo e abordagem

Entregar um website institucional responsivo em português, usando Next.js App Router, TypeScript, Tailwind CSS, Framer Motion e Lucide. O projeto será frontend-only, sem backend, autenticação ou banco. Rotas: `/`, `/kung-fu`, `/naturologia`, `/contato` e `/privacidade`. Um módulo de configuração concentrará textos, serviços habilitados, planos/preços, contatos, locais e sinalizadores de confirmação; dados de demonstração permanecerão `noindex, nofollow`. O conteúdo-base será a página original pública do Google Sites, lida integralmente em 3 de dezembro de 2026. Itens não encontrados no original, como datas para etapas intermediárias da linha do tempo e confirmação de endereços/valores, não serão inventados.

Componentes compartilhados: cabeçalho responsivo e navegação móvel, rodapé, botão flutuante de WhatsApp, CTA, título de seção, cards informativos, e animações progressivas respeitando `prefers-reduced-motion`. A página inicial equilibra Kung Fu e naturologia; a página de Kung Fu explica o estilo com distinção entre tradição oral e fatos, Ma Bu, cronologia de linhagem fornecida pelo professor e uma galeria substituível; naturologia descreve cada prática com linguagem objetiva e sem alegações de cura; contato oferece escolha de serviço/local e encaminha apenas para WhatsApp oficial, sem coleta de dados sensíveis ou pagamentos.

Os links `wa.link/5vuxe3` (aula) e `wa.link/jok6cf` (terapias) permanecem configuráveis e serão testados quanto a resposta/redirect, sem alegar autorização final. O brief pede outro `wa.link/5vuxe3` para Kung Fu e `jok6cf` para planos/atendimentos; o original usa `jok6cf` para naturologia e locais, portanto essa rota será mantida. Endereços e preços usarão exatamente o conteúdo publicado e terão avisos de confirmação pré-publicação. Fotografias reais não estão disponíveis no texto extraído; não gerar pessoas reconhecíveis. Usar arte editorial ilustrativa no hero, com legenda acessível que deixa claro seu caráter artístico, e placeholders explicitamente identificados na galeria até substituição por imagens autorizadas.

## Estrutura do projeto

- `app/`: layout global, páginas de rota, CSS global, metadados, robots, sitemap e manifesto de rotas.
- `components/`: navegação, rodapé, CTAs, cartões, seções e componentes interativos de galeria/linhagem/agenda.
- `config/site.ts`: textos, dados biográficos, serviços e habilitação, planos, contatos, endereços e status de confirmação.
- `public/images/`: ilustração editorial do hero e, posteriormente, fotografias reais autorizadas.
- `README.md`: execução, deploy na Vercel, atualização de conteúdo/imagens, preços, serviços, contatos e pendências.

## Direção visual

Design Movement: editorial contemporâneo de inspiração em pintura de tinta chinesa e papel de arroz, sem imitar iconografia religiosa.

Core Principles: autenticidade às fontes; duas áreas com igual dignidade visual; leitura editorial clara; interação acessível, rápida e discreta.

Color Philosophy: carvão `#141414` e vermelho imperial `#8B1E24` comunicam presença e disciplina; dourado envelhecido `#C4A265` marca tradição sem luxo ostensivo; marfim `#F5F0E6` e cinza pedra `#77736D` dão calma e legibilidade.

Layout Paradigm: composição editorial assimétrica, hero panorâmico com texto à esquerda e motivo ilustrado à direita, painéis alternados escuros e claros, linhas verticais na cronologia e linhagem responsiva.

Signature Elements: textura sutil de papel; filetes topográficos/montanhas; selo geométrico abstrato em vermelho.

Interaction Philosophy: navegação direta, microinterações curtas, controles por teclado e sem dependência de movimento para compreender o conteúdo.

Animation: entradas suaves de opacidade/translação curta e revelação por scroll; linhagem com progressão curta; transições de galeria; desativação/redução via `prefers-reduced-motion`.

Typography System: serifada elegante para títulos (Cormorant Garamond) e sans legível para corpo (Manrope), com fallbacks locais; títulos responsivos e corpo com contraste e espaçamento generosos.

Brand Essence: tradição marcial e cuidado naturólogo em Florianópolis/São José, guiados pelo trabalho de Diego Feng; personalidade: serena, disciplinada, acolhedora.

Brand Voice: direta, respeitosa e informativa. Exemplos: “Tradição, disciplina e equilíbrio.” / “Um cuidado individualizado, construído em conversa.”

Wordmark & Logo: logotipo tipográfico “SHEN LI” com pequeno carimbo quadrado abstrato, sem símbolo religioso.

Signature Brand Color: vermelho imperial `#8B1E24`.

## Restrições importantes

Não afirmar que etapas em andamento foram concluídas: a página original chama Tuina e Fitoterapia Chinesa de pós-graduação em andamento; apenas ETOSP/Acupuntura aparece como especialização concluída. Não converter narrativas do Hung Gar em fatos documentados: atribuir a origem lendária de Hung Hei Gong à tradição e reservar linguagem factual à descrição geral do estilo. A sequência da linhagem é apresentada como transmissão declarada pelo professor, sem datas ou acrescentar pessoas. Preços, endereços e disponibilidade serão marcados pendentes. Não incluir depoimentos, resultados clínicos garantidos, marcas do desenvolvedor, nem pagamentos.

## Etapas de execução

1. Montar o scaffold Next.js/TypeScript/Tailwind e dependências pedidas.
2. Implementar a configuração central e componentes compartilhados.
3. Desenvolver páginas e conteúdo verificado com layouts e navegação adaptáveis.
4. Acrescentar SEO individual com demonstração `noindex,nofollow`, sitemap/robots coerentes, Schema.org e manifesto de rotas.
5. Rodar build de produção e checagens HTTP/diagnósticos; verificar links, navegação, acessibilidade essencial e cálculos de planos.
6. Documentar no README e salvar o projeto conforme o fluxo do Webdev.
