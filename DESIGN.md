# Upper Technology · Design system

## Jornada e conteúdo

A marca atende pequenas empresas com sites, automação e IA. A home deve permitir reconhecer a oferta, explorar um serviço, conferir o fluxo ilustrativo e solicitar a auditoria gratuita. As páginas de serviço apresentam escopo e contexto antes de convidar ao contato. Use o conteúdo localizado de `src/content/` para inglês, português e espanhol. A troca de idioma aponta para a página equivalente.

O título tem prioridade, seguido de uma descrição curta e de uma ação primária. Use uma ação secundária textual quando ela representar outro caminho útil. Trate serviços, processo, setores e FAQ como partes distintas da jornada. Preserve a identificação da demonstração como conceito. O vídeo da home é material editorial licenciado e ilustra o trabalho de desenvolvimento.

## Tokens

| Papel | Valor em `src/styles/globals.css` | Uso |
| --- | --- | --- |
| Azul-marinho | `--navy: #071a31` | Cabeçalho, rodapé, demonstração e ação sobre dourado |
| Texto principal | `--ink: #102942` | Títulos e texto de alta ênfase |
| Azul | `--blue: #125da1` | CTA primária, foco em superfícies claras e estado de etapa |
| Dourado | `--gold: #f0c975` | CTA de cabeçalho, convite final e foco sobre azul-marinho |
| Dourado escuro | `--gold-ink: #76520a` | Detalhes e texto sobre superfícies claras |
| Superfícies | `--paper`, `--white`, `--soft` | Fundo, formulários e seções editoriais |
| Texto secundário | `--muted`, `--dark-muted` | Descrições em superfícies claras e escuras |
| Largura e margem | `--max-width: 80rem`, `--gutter: clamp(1.25rem, 4vw, 4rem)` | Contêiner alinhado em todas as páginas |
| Espaço de seção | `--section-space: clamp(3.5rem, 8vw, 7.5rem)` | Ritmo vertical entre blocos de conteúdo |
| Raio de superfície | `--radius: .75rem` | Foto, grade de serviços, formulário e demo |

Use Manrope Variable servida localmente. O corpo começa em 16 px. Títulos escalam com `clamp()` e aceitam quebra em traduções longas. Capções e metadados secundários usam 13 a 14 px. Use bordas de 1 px para organizar superfícies e contraste de cor para distinguir seções.

## Componentes e layout

| Componente | Regra |
| --- | --- |
| Cabeçalho | Logo original com recorte otimizado. Menu inline a partir de 961 px. Em larguras menores, o botão revela links, idiomas e auditoria em uma lista navegável por teclado. |
| Hero | Título e chamadas em primeiro plano, com vídeo decorativo silencioso ao fundo. Poster WebP prioritário, controle de pausa e arquivo MP4 específico para telas menores. |
| Serviços | Um link por serviço. Empilhe no mobile e use divisão vertical entre os três itens a partir de 768 px. |
| Processo | Lista ordenada com etapa, título e descrição. Avalie as traduções antes de adicionar colunas. |
| Demo | Botões de etapa com `aria-current="step"`. Anuncie o conteúdo ativo em uma região `aria-live` e mantenha a etapa acessível por ação direta ou avanço. |
| FAQ | Use `details` e `summary`. A mudança de estado é imediata. |
| Páginas internas | Cabeçalho azul-marinho com título, resumo e link para o início. Entregáveis, setores, demo e formulário usam superfícies claras com bordas leves. |
| Formulários | Rótulos persistentes, campos de 16 px, mensagens situadas junto à ação, consentimento com rótulo e link separados. Use a mesma API para auditoria e contato, enviando `kind`. |
| Foco e toque | Use foco de 3 px com afastamento de 4 px nos controles. Aplique áreas confortáveis de 44 px na navegação e nos principais controles. Devolva o foco ao botão ao fechar o menu com Escape. |

O layout assume uma coluna na base. A partir de 576 px, algumas grades compactas podem usar mais colunas. Aos 768 px, entram as colunas do hero e das seções editoriais. Aos 961 px, cabeçalho, processo e contato adotam a composição ampla. Teste as seis larguras de referência e 320 px como condição adicional. Preserve zoom e rolagem nativos.

## Movimento

| Interação | Propriedades e duração | Motivo |
| --- | --- | --- |
| Pressionar CTA ou botão de menu | `transform: scale(.97)`, 100 ms ao pressionar e 75 ms ao soltar | Confirmação tátil visual rápida |
| Abrir menu com ponteiro | Opacidade e translação de 4 px em 180 ms, ancoradas ao cabeçalho | Relação entre o controle e o painel |
| Navegar com teclado, fechar menu e mudar etapas | Imediato | Foco e conteúdo respondem junto à ação |

Use `cubic-bezier(.23,1,.32,1)` e propriedades explícitas. Em `prefers-reduced-motion`, retire escala e translação da interação. Restrinja hover ao ponteiro fino. Aplique alteração de cor e borda ao estado ativo antes de considerar qualquer animação adicional.

## Implementação e revisão

A base continua em Next.js, React, TypeScript e CSS. Os componentes interativos recebem o texto localizado do servidor. A validação Zod do cliente carrega no envio e o servidor repete a validação. Mantenha as rotas em `src/lib/routes.ts` e os metadados em `src/lib/seo.ts`.

Antes de aprovar uma alteração, execute `npm run lint`, `npm test`, `npm run typecheck`, `npm run build`, `node scripts/check-built-pages.mjs` e `npm run test:e2e`. Para a suíte de navegador, instale Chromium com `npx playwright install chromium` ou indique o Chromium disponível via `TEST_CHROMIUM_PATH`.

A publicação segue [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md). Mantenha segredos no ambiente de deploy e faça a revisão no Preview da Vercel antes da promoção autorizada.


### Vídeo e animação JavaScript

O hero usa um trecho de nove segundos do [vídeo de Mikhail Nilov no Pexels](https://www.pexels.com/video/close-up-shot-of-a-person-typing-on-the-laptop-7989703/), com corte e compressão locais. O H.264 é servido do próprio site, com arquivos dedicados de 1280 px e 720 px e uma imagem estática WebP. O vídeo carrega apenas quando elegível para reprodução, pausa fora da área visível ou em outra aba e respeita `prefers-reduced-motion` e economia de dados quando o navegador informa essa preferência. O controle permite iniciar e pausar pelo teclado. Em erro de mídia a imagem permanece.

Os títulos, cartões, etapas, trechos legais, demonstração e chamadas para ação usam `IntersectionObserver` e Web Animations API para entradas de 220 ms em `transform` e `opacity`. Elementos irmãos que entram juntos têm atraso de 34 ms, limitado a 68 ms. A primeira tela e os campos de formulário permanecem estáveis. O conteúdo está visível no HTML e qualquer animação em curso é cancelada ao receber foco, ao navegar ou ao alterar a preferência de movimento. As referências consultadas foram [Emil Kowalski](https://github.com/emilkowalski/skills) e as [diretrizes de interface da Vercel](https://github.com/vercel-labs/web-interface-guidelines).
