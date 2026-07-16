# REFERENCES.md — Radar de Design aplicado à SURTO

> Destilado de 20 relatórios diários de tendências (07–14 jul 2026).
> Este documento é **fonte de verdade** para qualquer agente que gere layout, visual ou copy.
> Regra: se uma decisão de design contraria este arquivo, ela precisa de justificativa escrita.

---

## 1. O achado que muda o projeto

**A tendência nº1 de 2026 é a rejeição do visual polido gerado por IA.**

Aparece em praticamente todos os 20 relatórios, com nomes diferentes mas a mesma tese:

| Nome nos relatórios | Descrição recorrente |
|---|---|
| Imperfect by Design | traços irregulares, imperfeição deliberada, "feito à mão" |
| Grainy Blur | soft-focus + granulado, "reação direta contra a estética ultra-polida de IA" |
| Tactile Craft | bordado, feltro, papel recortado, costura — material físico na tela |
| Estética Scrapbook | papel, adesivos, anotação à mão (+90% de busca no ano) |
| Hand-drawn | busca por elementos desenhados à mão subiu ~30% |

E o dado mais duro de todos: *"60% dos designers usam IA para conceitos iniciais, mas storytelling, emoção e leitura cultural seguem sendo humanos."*

### O problema honesto
A SURTO, do jeito que está, é **exatamente o que a tendência está rejeitando**: renders lisos, iluminação de estúdio perfeita, zero imperfeição, zero mão humana. Se a gente entregar assim, um diretor de arte experiente vai bater o olho e pensar "isso saiu de um gerador".

### A saída (e ela é boa)
Não é abandonar o polido — é **contrastar**. A tese da marca vira:

> **Superfície industrial impecável. Camada humana suja por cima.**

O dispositivo é frio, preciso, sem alma — porque é uma máquina.
A comunicação em volta dele é humana, granulada, imperfeita — porque é sobre gente.

Aplicações concretas:
- **Grain/noise overlay** em todas as fotos de campanha (não no produto de estúdio)
- **Aberração cromática sutil** nas bordas de imagens de uso
- **Anotações à mão** sobre os visuais técnicos (setas, círculos, medições rabiscadas — tipo caderno de engenheiro)
- **Scan/xerox texture** em seções de texto denso
- **Imperfeição no motion**: micro-tremores, não easing perfeito

Isso resolve o problema E vira a assinatura da marca. Nenhum concorrente de wearable faz isso.

---

## 2. Cor — o risco do verde

**Cores Dopamínicas** e **Y2K / Estética Dial-up** aparecem repetidas. Citação literal dos relatórios: *"sans-serif de baixa resolução, verde-limão dominante — no auge com o álbum Brat da Charli XCX"* e *"verde neon, azul elétrico e amarelo brilhante dominam interfaces"*.

**Leitura:** o Verde Gama (#C6FF00) está no pico da moda. Isso significa:
- ✅ A marca lê como "agora", contemporânea, do momento
- ⚠️ Corre risco de virar mais um site verde-neon-em-fundo-preto

**Decisão:** manter o verde, mas **descolar da moda pela função**. O verde da SURTO não é decorativo nem "dopamínico" — ele é **sinal fisiológico**. Acende quando o cérebro atinge estado. Nunca aparece como preenchimento alegre, gradiente ou blob. É luz de instrumento, não de festa.

Regra dura: **verde = dado. Se não representa um estado neural, não é verde.**

E o magenta (#FF2E88) permanece como **detonador**: só no pico, nunca decorativo (regra definida pelo Gabriel).

---

## 3. Estrutura de web — o que está ganhando prêmio

Recorrente nos relatórios sobre web design premiado (Awwwards SOTD):

> *"Composições em bento grid, dark mode como padrão, micro-interações no scroll e headlines superdimensionadas dominam o web design premiado."*
> *"Grids modulares tipo bento, dark mode por padrão, gradientes ousados e micro-interações no scroll."*

**Checklist aplicável à SURTO:**

| Elemento | Status atual | Ação |
|---|---|---|
| Dark mode por padrão | ✅ já é | manter |
| Headline superdimensionada | ✅ já é (Archivo Black) | manter |
| Micro-interações no scroll | 🟡 parcial (reveal + parallax) | aprofundar: scroll-linked, não só fade |
| Bento grid | ❌ ausente | **usar no admin/dashboard** — é onde bento faz sentido de verdade |
| Gradientes ousados | ❌ ausente | **não adotar** — contraria a disciplina da marca |

Nota: "gradiente ousado" é o item mais genérico da lista. Ignorar de propósito é uma decisão de marca, não um esquecimento.

---

## 4. Tipografia — Type Collage

> *"Múltiplas fontes, tamanhos e pesos colididos numa mesma peça. Letras que esticam, derretem e sugerem movimento mesmo paradas."*
> *"A fonte virou o personagem principal: escalas gigantes ao lado de textos minúsculos."*

**Aplicável parcialmente.** A SURTO não faz colagem caótica (não é a personalidade dela — ela é disciplinada, quase militar). Mas adota:
- **Contraste extremo de escala**: headline gigante ao lado de label de 9px. Já fazemos, intensificar.
- **Tipografia como personagem**: o Γ no wordmark já é isso.
- ❌ Não adotar: mistura de 3+ fontes, letras derretendo, colagem.

---

## 5. Motion-First / Logos Cinéticos

> *"Logos, tipografia e sistemas gráficos já concebidos com movimento embutido. Marca 'sentida', não só vista."*
> *"Microinterações deixam de ser firula e passam a guiar e explicar a experiência — movimento como linguagem, não ornamento."*

**Alta prioridade para a SURTO.** O símbolo Γ deve ter comportamento definido:
- Estado repouso: estático, verde fraco
- Estado ativo: pulsa no ritmo da onda cerebral
- Estado surto: glitch + vira magenta

Isso é **motion como dado**, não como enfeite — alinha com o manifesto. É o que a tendência pede e o que a marca justifica.

---

## 6. Contra-tendência: Interfaces Calmas

> *"Pausa visual do burnout digital: fontes serifadas, paletas reduzidas, logos diretos e layouts editoriais estruturados no lugar do bubbly saturado."*

Aparece como movimento oposto às cores dopamínicas. **Não adotar diretamente** (a SURTO é agressiva por definição), mas roubar uma coisa: **layout editorial estruturado**. A seção "diagnóstico" da landing já faz isso. Manter esse rigor nas seções de texto.

---

## 7. Referências de execução (o que estudar)

Peças e estúdios citados repetidamente nos relatórios — vale abrir e dissecar:

**Sites premiados (Awwwards SOTD):**
- Hildén & Kaira (3 menções)
- Radian (3 menções)
- Bucks Sauce (3 menções)
- Units, Wembi
- NRG — "Build Your Data Center" (transforma tema técnico em experiência visual — **caso mais próximo do nosso admin**)

**Embalagem / craft:**
- Varus 775 por OlssønBarbieri — Best of Show DIELINE 2026, sistema em 3 partes (vidro/alumínio/porcelana)
- Catalina Crunch — Grand Prize DIELINE 2026
- Fussy por Beta Design Office

**Estúdios de referência citados:** Pentagram, Base Design, Wolff Olins, Wedge, Clay

**Marcas com movimento de comunicação notável:**
- Back Market — campanha "Downgrade Now", identidade que vai *contra* a pressão de upgrade. **Espírito mais próximo do tom da SURTO** (marca que confronta, não seduz).
- Heinz, Coca-Cola, BIC — objeto banal reposicionado como ícone de design

---

## 8. Overlay técnico — achado de sites analisados ao vivo (14 jul 2026)

Quatro sites analisados diretamente (não relatório, observação direta): `21hrs.space` (experiência Apollo/NASA), `db-longbow.webflow.io` (carro esportivo britânico), `sui.io`, `digitalists.at`.

O padrão que se repete nos dois primeiros — e que é o achado mais aplicável ao projeto — é uma resposta concreta para a tese "produto polido, comunicação suja" (§1): a camada humana não precisa ser só grain e rabisco, pode ser um **sistema de overlay técnico fixo sobre a imagem de produto**.

| Elemento observado | Onde | Descrição |
|---|---|---|
| Moldura de cantos entalhados | 21hrs.space | cantos em L, cor âmbar/ocre, fixos na viewport, como visor de instrumento óptico |
| Crosshair/reticle sobre o hero | db-longbow.webflow.io | cruzes de mira nos cantos e centros de um grid 3×3, sobrepostas na foto do carro, fixas durante o scroll |
| Menu fullscreen por capítulo | 21hrs.space | tipografia condensada gigante, maiúscula, navegação por "capítulo" (INTRO/OVERVIEW/CREDIT) em vez de páginas |
| Canvas exploratório "drag to explore" | 21hrs.space | fotos e pontos de interesse (ícones circulares: frasco, pegada, imagem, doc) espalhados sobre uma superfície navegável por arraste |
| Microcopy técnica cravada no canto | db-longbow.webflow.io | blocos pequenos, mono, tudo maiúsculo, lidos como ficha técnica — não como marketing |
| Headline editorial estourando o container | db-longbow.webflow.io | tipografia condensada gigante que ultrapassa a margem do grid ("A NEW SPECIES") |

**Aplicação concreta na SURTO:**
- Overlay de crosshair/moldura técnica no hero do produto (`/produto`) — reforça "instrumento de precisão" sem precisar de gradiente ou blob.
- Canvas "drag to explore" como inspiração para a página `/tecnologia` (explorar estados neurais) ou para um widget de telemetria no admin (Épico 3.4) — visualização de sessões como pontos espalhados, não lista.
- Microcopy técnica mono/uppercase nos cantos das imagens de campanha, no lugar de (ou além de) legendas convencionais.

Isso não substitui grain/textura (§1) — soma um segundo mecanismo de "camada humana suja": não é sujeira orgânica, é sujeira **instrumental** (marca de régua, mira, ficha técnica). Os dois podem coexistir: grain no fundo, overlay técnico sobre o produto.

---

## 9. Regras finais para os agentes

Qualquer agente que produza visual, layout ou copy para a SURTO deve obedecer:

1. **Produto = polido. Comunicação = suja.** Grain, ruído e mão humana entram em tudo que não é o dispositivo em si.
2. **Verde é dado, não decoração.** Se não representa estado neural, não é verde.
3. **Magenta é detonador.** Só no pico. Nunca fundo, nunca preenchimento.
4. **Zero gradiente colorido.** Zero blob. Zero bubbly.
5. **Motion carrega informação.** Se a animação não diz nada, corta.
6. **Contraste de escala extremo** na tipografia. Gigante + minúsculo, nada no meio.
7. **Bento grid é do admin**, não da landing.
8. **A marca nunca pede licença.** Copy afirma, não vende.
9. **Overlay técnico é permitido sobre imagem de produto** (crosshair, moldura, microcopy mono) — é a versão "instrumental" da camada humana suja, ver §8.

---

*Atualizado: 14 jul 2026 · Fonte: 20 relatórios de tendências (07–14 jul 2026)*
