# BACKLOG.md — Plano de produção SURTO

> Estado do projeto e divisão de trabalho entre agentes.
> Atualizado por `surto-pm` a cada entrega.

---

## Time de agentes

| Agente | Departamento | Função |
|---|---|---|
| `surto-pm` | Produto | Quebra épicos em tarefas, mantém este arquivo, decide prioridade |
| `surto-visual` | Design | Gera key visuals e texturas no estilo da marca (prompts calibrados) |
| `surto-ui` | Design | Componentes e telas seguindo o `DESIGN-SYSTEM.md` |
| `surto-critic` | Design | Revisa TODA entrega contra `BRAND.md` + `DESIGN-SYSTEM.md`. Poder de veto. |
| `surto-copy` | Conteúdo | Textos na voz da marca (§5 do `BRAND.md`) |
| `surto-front` | Engenharia | Next.js, páginas, rotas, RSC |
| `surto-api` | Engenharia | Prisma, schema, rotas de API, auth |
| `surto-data` | Engenharia | Seed realista: vendas, estoque, envios, telemetria |
| `surto-qa` | Engenharia | Testes, acessibilidade, performance, responsivo |

**Contexto obrigatório de todo agente:** `BRAND.md`, `DESIGN-SYSTEM.md`, `REFERENCES.md`.
Agentes de engenharia leem também `ARCHITECTURE.md`.

---

## Concluído ✅

| Entrega | Responsável |
|---|---|
| Naming, manifesto, arquétipo | — |
| Paleta, tipografia, sistema de logo | — |
| 7 key visuals (produto, uso, textura, billboard, app, embalagem, hero) | — |
| Brand book v1 (PDF, 12 páginas) | — |
| Landing page protótipo (HTML único) — **layout de exemplo, não final** | — |
| Documentos de fundação (BRAND, DESIGN-SYSTEM, ARCHITECTURE, REFERENCES) | — |

---

## Épico 1 — Fundação técnica

> **1.1 em andamento:** scaffold de código já está em `src/`, `public/fonts/`, `package.json` etc. Falta rodar `npm install` — ver nota no fim do arquivo.

| # | Tarefa | Agente | Dep. |
|---|---|---|---|
| 1.1 | Scaffold Next.js 15 + TS + Tailwind, tokens em `tokens.css` | `surto-front` | — |
| 1.2 | `schema.prisma` + migration inicial | `surto-api` | — |
| 1.3 | Seed com dados realistas (300 pedidos, 4 CDs, 12 meses de histórico, telemetria) | `surto-data` | 1.2 |
| 1.4 | Primitivos de UI: Button, Card, Metric, Table, Badge | `surto-ui` | 1.1 |
| 1.5 | Componentes de marca: `<Gamma>`, `<Waveform>`, `<Grain>`, `<Glitch>` | `surto-ui` | 1.1 |
| 1.6 | Auth do admin (Auth.js, credentials) | `surto-api` | 1.2 |

---

## Épico 2 — Site definitivo

> A landing atual é **referência de layout**, não código final. O site definitivo aplica a tese
> "superfície polida + camada humana suja" (`BRAND.md` §4), que o protótipo ainda não tem.

| # | Tarefa | Agente | Dep. |
|---|---|---|---|
| 2.1 | Aplicar camada de grain/textura nas seções de campanha | `surto-visual` | 1.5 |
| 2.2 | Anotações à mão sobre os visuais técnicos (caderno de engenheiro) | `surto-visual` | — |
| 2.3 | Home: hero + diagnóstico + produto + estados + pico + app + CTA | `surto-front` | 1.4, 2.1 |
| 2.4 | Página `/produto`: specs, materiais, corte técnico | `surto-front` `surto-copy` | 2.3 |
| 2.5 | Página `/tecnologia`: como o dispositivo lê estado neural | `surto-front` `surto-copy` | 2.3 |
| 2.6 | Página `/reservar`: form com validação Zod, grava lead no banco | `surto-front` `surto-api` | 1.2 |
| 2.7 | Motion do símbolo Γ (repouso → ativo → surto) | `surto-ui` | 1.5 |
| 2.8 | Review de marca | `surto-critic` | 2.3–2.7 |
| 2.9 | Lighthouse ≥95, a11y AA, responsivo até 360px | `surto-qa` | 2.8 |

---

## Épico 3 — Admin: Dashboard

> Único lugar onde **bento grid** é permitido (`REFERENCES.md` §3).
> Referência a dissecar: "NRG — Build Your Data Center" (Awwwards SOTD) — tema técnico virando experiência visual.

| # | Tarefa | Agente | Dep. |
|---|---|---|---|
| 3.1 | Layout do admin: sidebar, topbar, bento grid base | `surto-ui` | 1.4 |
| 3.2 | Visão geral: receita, pedidos, ticket médio, dispositivos ativos | `surto-front` | 3.1, 1.3 |
| 3.3 | Gráficos (Recharts) obedecendo a paleta — verde em opacidades, magenta só na queda | `surto-ui` | 3.2 |
| 3.4 | Widget de telemetria ao vivo: sessões em curso, surtos hoje | `surto-front` | 1.3 |

---

## Épico 4 — Admin: Vendas & Financeiro

| # | Tarefa | Agente | Dep. |
|---|---|---|---|
| 4.1 | Lista de pedidos: filtro, busca, status, paginação server-side | `surto-front` `surto-api` | 1.3 |
| 4.2 | Detalhe do pedido: itens, pagamento, envio, timeline | `surto-front` | 4.1 |
| 4.3 | Financeiro: receita bruta/líquida, taxas por método, margem, DRE simplificado | `surto-front` `surto-api` | 1.3 |
| 4.4 | Fluxo de caixa projetado (12 meses) | `surto-api` | 4.3 |

---

## Épico 5 — Admin: Logística

> Aqui o projeto prova capacidade além de design. É a parte que impressiona quem contrata dev.

| # | Tarefa | Agente | Dep. |
|---|---|---|---|
| 5.1 | Estoque por CD: disponível, reservado, ponto de reposição, alerta de ruptura | `surto-front` `surto-api` | 1.3 |
| 5.2 | Envios: status, transportadora, rastreio, SLA, atrasos | `surto-front` | 1.3 |
| 5.3 | Mapa de distribuição por UF (SVG do Brasil, densidade em verde) | `surto-ui` | 5.2 |
| 5.4 | Regra de alocação: qual CD atende qual pedido (menor custo × prazo) | `surto-api` | 5.1 |
| 5.5 | Alerta de ruptura de estoque — **único lugar do admin com magenta** | `surto-ui` | 5.1 |

---

## Épico 6 — Fechamento

| # | Tarefa | Agente |
|---|---|---|
| 6.1 | Brand book v2 (inclui regra do magenta, camada de textura, motion do Γ) | `surto-visual` |
| 6.2 | README do repositório — o case escrito, como portfólio | `surto-copy` |
| 6.3 | Vídeo/GIF de walkthrough do admin | `surto-visual` |
| 6.4 | Auditoria final de marca | `surto-critic` |

---

## Riscos conhecidos

| Risco | Mitigação |
|---|---|
| Visual "cheira a IA" (tendência 2026 rejeita o polido) | Camada humana suja — Épico 2.1/2.2. **Prioridade alta.** |
| Verde-limão parece seguir moda (efeito Brat) | Verde é dado, nunca decoração. Regra dura no `DESIGN-SYSTEM.md`. |
| Admin virar dashboard genérico | Bento + telemetria neural (nenhum e-commerce tem isso) + paleta disciplinada |
| Escopo explodir | `surto-pm` corta. Épicos 1–3 já formam um portfólio completo. 4–6 são upside. |

---

## Nota — 14 jul 2026, scaffold 1.1

Estrutura de código criada: `src/app/(site)`, `src/app/(admin)`, `src/app/api`, `src/components/{ui,site,admin,brand}`, `src/lib`, `src/types`, `src/styles/tokens.css` (todos os tokens de `DESIGN-SYSTEM.md` mapeados pro Tailwind v4 via `@theme`), fontes copiadas para `public/fonts/`, `layout.tsx` e home provisória on-brand.

`npm install` não roda de forma confiável a partir do sandbox porque a pasta do projeto é acessada via mount cruzado Windows↔Linux, que quebra em operações de rename do npm (`ENOTEMPTY`). **Ação: rodar `npm install` e depois `npm run dev` direto no terminal do VS Code no Windows** — lá é sistema de arquivos nativo, não deve dar esse problema.
