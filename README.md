# Shen Li — A força da essência

Site institucional em Next.js App Router, TypeScript e Tailwind CSS, com páginas para Kung Fu Hung Gar, Naturologia, contato e privacidade. Os textos, planos, serviços, locais, imagens e links de agendamento são mantidos em `config/site.ts`.

## Executar localmente

Requisitos: Node.js 22 ou compatível e pnpm `11.25.0`.

```bash
pnpm install
pnpm dev
```

Acesse `http://localhost:3000`. Verifique o build de produção com:

```bash
pnpm typecheck
pnpm build
pnpm start
```

## Publicar na Vercel

Importe o repositório na Vercel e mantenha o framework como Next.js. Use o comando de instalação `pnpm install --frozen-lockfile`, o build `pnpm build` e a pasta de saída padrão do Next.js. Não é necessário criar banco de dados, servidor adicional ou segredo. Configure Node 22 ou mais recente. Depois de aprovado o domínio público, defina `NEXT_PUBLIC_SITE_URL` na Vercel com a URL canônica final, sem barra no fim. Não use o domínio Preview como canônico.

A demonstração mantém `demoMode: true` e `confirmation.publicationIndexing: false`, portanto metadados não indexáveis permanecem ativos e o sitemap intencionalmente não publica endereços absolutos. Só altere essas duas opções e publique o sitemap depois de autorização do professor e confirmação do domínio real. Metadados de URL, sitemap e Open Graph absoluto dependem de `NEXT_PUBLIC_SITE_URL` confirmado.

## Atualizar textos, biografia e imagens

Edite `config/site.ts`. A ilustração do hero está referenciada no caminho gerenciado `site.hero.image`, com texto alternativo/caption que a identifica como arte ilustrativa — não representa Diego, seus mestres, alunos ou locais. As cinco imagens recuperadas do Google Sites original estão incluídas em `public/images/original/`; a marca Shen Li aparece no rodapé e o retrato de Diego na biografia. As três fotos de contexto permanecem arquivadas localmente, mas não são exibidas na página de Naturologia. A galeria Kung Fu permanece com marcadores porque o conjunto recuperado não contém registros identificáveis de treino, formas, posturas, eventos ou alunos. A autorização para reutilização pública das imagens ainda deve ser confirmada antes da publicação definitiva.

A galeria Kung Fu suporta ampliação por teclado/click quando fotografias de treino apropriadas forem aprovadas e os `src` forem adicionados. Os cartões vazios identificam claramente esses registros marciais específicos como pendentes.

## Atualizar preços e habilitar serviços

Altere valores, número de sessões e validade exclusivamente em `site.plans`, no arquivo `config/site.ts`. O formato monetário brasileiro é calculado por `formatBRL`. O aviso de que os preços publicados originalmente eram à vista permanece na interface. Confirme os valores com o professor antes de remover qualquer aviso de pendência.

Cada item de `site.services` tem `enabled: true` ou `false`; a página de Naturologia renderiza somente os habilitados. Textos não devem prometer cura, resultado garantido ou substituição de tratamento médico.

## Modificar contatos, endereços e redes sociais

Os atalhos `site.contact.kungFu` e `site.contact.naturology` foram testados: ambos retornam HTTP 200 e redirecionam para WhatsApp, cada qual com seu texto inicial publicado originalmente. O formulário de agendamento direciona a aula experimental e os atendimentos/planos para o respectivo atalho original; a escolha de local é informativa e pode ser detalhada pelo visitante na conversa. Não se infere a titularidade do número apenas pelo redirecionamento. Diego deve confirmar a titularidade e autorizar cada canal antes da publicação. Atualize locais em `site.locations`; `mapQuery` é usado para links públicos de busca no Google Maps sem API paga. Atendimento domiciliar, endereços e disponibilidade aparecem como pendentes de confirmação. `socialLinks` está vazio até uma conta oficial ser confirmada.

## Pendências antes da publicação definitiva

- Professor confirmar os três valores, o pagamento à vista, as validades dos planos e que continuam vigentes.
- Confirmar nome/endereço atual do Instituto Ciência e Cultura Brasil-China e unidade/local exato do Hai Zen no Centro Empresarial Orlando Odilio Koerich.
- Confirmar se atendimento domiciliar está disponível e em quais condições/regiões.
- Abrir e testar os atalhos `https://wa.link/5vuxe3` (aula experimental) e `https://wa.link/jok6cf` (sessões/planos) e confirmar destino e titularidade.
- Confirmar autorização de uso das fotografias visíveis no Google Sites original; inserir somente arquivos aprovados e descrições alternativas fiéis.
- Confirmar conta(s) de rede social oficial(is) antes de preencher `socialLinks`.
- Revisar descrições das práticas, privacidade e qualquer observação profissional com Diego.
- Confirmar domínio público, `publicOrigin`, visibilidade e se/when deve habilitar indexação. A demonstração permanece `noindex, nofollow` até autorização expressa.

## Stack

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Framer Motion e Lucide React. Dados estáticos, sem backend, autenticação, banco, pagamentos ou formulários de dados sensíveis.
