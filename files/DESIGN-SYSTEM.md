# DESIGN-SYSTEM.md — Sistema de design SURTO

> Fonte de verdade para tokens, tipografia, espaçamento e componentes.
> Todo código de UI deriva daqui. Valor hardcoded fora deste arquivo = bug.

---

## 1. Cor

### Tokens

| Token | Hex | Papel | Uso permitido |
|---|---|---|---|
| `--blackout` | `#0A0A0A` | Fundo base | Fundo de tudo. ~95% da tela. |
| `--carbon` | `#151515` | Superfície elevada | Cards, painéis, linhas do bento grid. |
| `--carbon-2` | `#1E1E1E` | Superfície elevada 2 | Hover, estados ativos, bordas de card. |
| `--line` | `#252525` | Divisores | Bordas, réguas, separadores. |
| `--gamma` | `#C6FF00` | **Sinal neural** | Dados, estados, métricas, CTA primário. |
| `--magenta` | `#FF2E88` | **Detonador** | Pico gama, alerta crítico, glitch. E nada mais. |
| `--cream` | `#F2F2F2` | Texto primário | Headlines, texto de alto contraste. |
| `--grey` | `#8A8A8A` | Texto secundário | Parágrafos de apoio. |
| `--grey-dim` | `#5A5A5A` | Texto terciário | Labels, captions, placeholders. |

### Regras duras

1. **Verde = dado.** Se o elemento não representa um estado neural, uma métrica ou uma ação primária, ele **não pode ser verde**.
2. **Magenta = evento.** Só aparece quando algo *dispara*: pico gama, alerta crítico, falha. Nunca como fundo, preenchimento ou destaque decorativo.
3. **Zero gradiente colorido.** Gradientes permitidos: apenas preto→transparente (véus de imagem) e verde→transparente (glow de sinal).
4. Nenhuma cor fora desta tabela. Sem exceção — nem "só um azulzinho pro gráfico". Gráficos usam verde + escalas de cinza.

### Cores de dados (dashboard)

Séries de gráfico usam **variação de opacidade do verde**, não cores diferentes:

```
série 1: var(--gamma) @ 100%
série 2: var(--gamma) @ 55%
série 3: var(--gamma) @ 30%
negativo/queda: var(--magenta) @ 80%
```

---

## 2. Tipografia

| Papel | Fonte | Uso |
|---|---|---|
| **Display** | Archivo Black (400) | Headlines, wordmark, números grandes. Caixa alta preferencial. |
| **Corpo / UI** | Space Grotesk (400/500/700) | Parágrafos, interface, tabelas, labels. |

### Escala (contraste extremo — gigante ou minúsculo, nada no meio)

| Nível | Tamanho | Fonte | Uso |
|---|---|---|---|
| `hero` | `clamp(44px, 7.4vw, 104px)` | Display | Headline de página |
| `h1` | `clamp(30px, 3.6vw, 48px)` | Display | Título de seção |
| `h2` | `22px` | Display | Título de card |
| `metric` | `clamp(32px, 4vw, 56px)` | Display | Números do dashboard |
| `body` | `16px` | Space Grotesk 400 | Parágrafo |
| `body-sm` | `14px` | Space Grotesk 400 | Texto de apoio |
| `label` | `11px` · tracking `3px` · UPPERCASE | Space Grotesk 500 | Labels, eyebrows |
| `micro` | `9px` · tracking `4px` · UPPERCASE | Space Grotesk 500 | Captions, rodapés, tags |

**Proibido:** tamanhos intermediários (18px, 20px, 24px como corpo de texto). O contraste é a assinatura.

### Eyebrow (marcador de seção)
Sempre: traço de 26px + label em `--gamma`, tracking 5px, uppercase.

---

## 3. Espaçamento

Escala base **4px**. Valores permitidos:

```
4 · 8 · 12 · 16 · 24 · 32 · 44 · 60 · 80 · 120 · 180
```

| Contexto | Valor |
|---|---|
| Padding interno de card | `32px` |
| Gap entre cards (bento) | `1px` (linha viva, fundo `--line`) |
| Padding de seção (landing) | `clamp(90px, 12vh, 150px)` vertical |
| Max-width de conteúdo | `1180px` |
| Padding lateral | `clamp(22px, 5vw, 50px)` |

**Border-radius:** `0`. Sempre. A marca é angular. Exceção única: o círculo do símbolo Γ.

---

## 4. Grid

- **Landing:** grid de 12 colunas, mas seções usam layouts assimétricos (1fr 1fr, 2fr 3fr). Nunca centralizar tudo.
- **Admin:** **bento grid** — cards de tamanhos diferentes num grid modular, separados por linhas de 1px. É o único lugar onde bento é permitido (ver `REFERENCES.md` §3).

---

## 5. Motion

**Princípio:** se a animação não carrega informação, ela é cortada.

| Token | Valor | Uso |
|---|---|---|
| `--ease` | `cubic-bezier(.2,.7,.2,1)` | Padrão |
| `--dur-fast` | `180ms` | Hover, feedback imediato |
| `--dur` | `350ms` | Transição de estado |
| `--dur-slow` | `900ms` | Reveal de scroll |

### Comportamentos definidos
- **Scroll reveal:** `translateY(26px)` + fade, stagger de 70ms.
- **Onda cerebral:** barras verticais, altura variável, pulso contínuo — representa dado real, não enfeite.
- **Glitch (só no pico):** deslocamento RGB de 2px + salto de 1 frame. Dura 400ms. Nunca em loop.
- **Reduced motion:** tudo desligado. Sem exceção.

---

## 6. Textura — a camada humana

> Ver `BRAND.md` §4. O produto é polido; tudo em volta é sujo.

| Elemento | Tratamento |
|---|---|
| Foto de produto (estúdio) | **Limpa.** Sem grain. É a máquina. |
| Foto de campanha / uso | Grain overlay 4-6%, aberração cromática sutil nas bordas |
| Seções de texto denso | Textura de scan/xerox em `opacity: .03` |
| Diagramas técnicos | Anotação à mão por cima (setas, círculos, medidas rabiscadas) |
| Fundo de seção "estados" | Textura neural, `opacity: .1`, sob véu preto |

Implementação do grain: SVG `feTurbulence` inline, não imagem — mantém o bundle leve e escala em qualquer viewport.

---

## 7. Componentes

### Botão
```
primary   → fundo --gamma, texto --blackout, sem radius
            hover: fundo transparente, texto --gamma, borda --gamma
ghost     → borda --gamma, texto --gamma, fundo transparente
            hover: fundo --gamma, texto --blackout
danger    → borda --magenta, texto --magenta (só em ações destrutivas)
```
Sempre: `11px`, tracking `3px`, uppercase, weight 700, padding `16px 30px`.

### Card (admin)
Fundo `--carbon`, sem radius, sem sombra. Separação por linha de 1px (`--line`), nunca por gap vazio.

### Métrica (dashboard)
```
[label micro, --grey-dim]
[número, Display, --cream ou --gamma se é a métrica-chave]
[delta, --gamma se sobe / --magenta se cai]
```

### Estado neural (badge)
```
ALFA  → --gamma @ 40%
BETA  → --gamma @ 70%
GAMA  → --magenta (é o pico — o único lugar onde magenta é status)
```

### Tabela
Sem zebra. Linhas separadas por 1px `--line`. Header em `label`. Números alinhados à direita, sempre em Display.

---

## 8. Acessibilidade (piso não-negociável)

- Contraste mínimo AA. `--gamma` sobre `--blackout` = 15.8:1 ✅. `--grey-dim` só em texto ≥14px.
- Foco de teclado **visível**: outline 2px `--gamma`, offset 2px. Nunca `outline: none` sem substituto.
- `prefers-reduced-motion` respeitado em 100% das animações.
- Todo ícone funcional tem `aria-label`.
- Responsivo até 360px.
