# SURTO

Projeto de identidade visual e desenvolvimento full-stack de uma marca fictícia.
Neuro-wearable de foco. Peça de portfólio.

> **Desligue o mundo. Ligue você.**

---

## Leia antes de tocar em qualquer coisa

Todo trabalho neste projeto — visual, código ou texto — obedece aos documentos em `docs/`.
Se uma decisão contraria um deles, ela precisa de justificativa escrita.

| Arquivo | O que é |
|---|---|
| `docs/BRAND.md` | Manifesto, tom de voz, não-negociáveis. **Comece por aqui.** |
| `docs/DESIGN-SYSTEM.md` | Tokens de cor, tipografia, espaçamento, componentes |
| `docs/REFERENCES.md` | Radar de tendências 2026 traduzido em decisões |
| `docs/ARCHITECTURE.md` | Stack, estrutura de pastas, modelo de dados |
| `docs/BACKLOG.md` | O que falta, quem faz, riscos |

### As três regras que resumem tudo

1. **Verde é dado.** Se não representa estado neural, não pode ser verde.
2. **Magenta é detonador.** Só no pico. Nunca decoração.
3. **Produto polido, comunicação suja.** A máquina é lisa; tudo em volta dela tem mão humana.

---

## Estrutura

```
surto/
├─ docs/            fonte de verdade — leia antes de agir
├─ assets/
│  ├─ keyvisuals/   imagens originais em alta (PNG)
│  ├─ web/          versões otimizadas (WebP)
│  └─ fonts/        Archivo Black + Space Grotesk (self-hosted)
├─ prototype/       landing de referência (HTML único, autossuficiente)
├─ deliverables/    brand book v1 (PDF)
├─ agents/          skills dos agentes (a criar)
└─ app/             aplicação Next.js (a criar)
```

## Estado atual

**Pronto:** naming, manifesto, paleta, tipografia, sistema de logo, 9 key visuals, brand book v1, protótipo de landing, documentos de fundação.

**Próximo:** skills dos agentes → scaffold Next.js → site definitivo → admin (dashboard, financeiro, logística).

Ver `docs/BACKLOG.md` para o plano completo.

---

## Nota sobre o protótipo

`prototype/landing-prototipo.html` é **referência de layout, não código final**.
Ele ainda não aplica a tese "camada humana suja" (`BRAND.md` §4) — isso entra no site definitivo (Épico 2).
