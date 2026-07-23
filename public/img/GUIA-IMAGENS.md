# Guia de imagens da home

> Status: todos os slots ja estao preenchidos com **pecas provisorias geradas no
> clima da marca** (preto, verde gama como sinal, magenta so nos picos). Servem
> para voce ver a composicao dentro de cada quadro. Para usar foto real, basta
> salvar o arquivo no mesmo caminho abaixo, com o mesmo nome. Ele substitui a
> peca provisoria na hora.

Cada bloco da home tem um espaço de imagem com um marcador tecnico na tela
(linha viva, reticula e o caminho do arquivo). Assim que voce colocar o arquivo
no caminho indicado, a foto aparece sozinha no lugar do marcador. Nada mais a
mexer no codigo.

Formato recomendado: **.webp** (mais leve). Fundo escuro combina com a marca.
Onde tiver troca no hover, o segundo arquivo termina em `-peak`.

Para trocar textos e ate os caminhos, edite `src/lib/content/home.ts`.

---

## Ja existem (nao precisa mexer)

    /img/hero.webp        fundo do heroi e menu
    /img/product.webp     menu e produto
    /img/lifestyle.webp   menu
    /img/app.webp         menu

## Galeria horizontal  (proporcao livre, alterna 3:4 e 4:3)

    /img/gallery/01.webp   Alfa
    /img/gallery/02.webp   Ruido
    /img/gallery/03.webp   Beta
    /img/gallery/04.webp   Sessao
    /img/gallery/05.webp   Gama
    /img/gallery/06.webp   78g
    /img/gallery/07.webp   Botoes

## Blocos grandes  (proporcao 3:4, vertical)

    /img/showcase/produto.webp
    /img/showcase/tecnologia.webp

## Arquivo de estados  (quadrado 1:1, base + hover)

    /img/states/alfa.webp        /img/states/alfa-peak.webp
    /img/states/beta.webp        /img/states/beta-peak.webp
    /img/states/gama.webp        /img/states/gama-peak.webp
    /img/states/bloco.webp       /img/states/bloco-peak.webp
    /img/states/noite.webp       /img/states/noite-peak.webp
    /img/states/vespera.webp     /img/states/vespera-peak.webp
    /img/states/deadline.webp    /img/states/deadline-peak.webp
    /img/states/codigo.webp      /img/states/codigo-peak.webp

## Reserva  (proporcao 4:5, vertical)

    /img/reserve/01.webp
    /img/reserve/02.webp
    /img/reserve/03.webp
    /img/reserve/04.webp

## Parceiros  (logos, .svg de preferencia, fundo transparente)

    /img/partners/01.svg  ...  /img/partners/08.svg

## Social  (quadrado 1:1)

    /img/social/01.webp  ...  /img/social/06.webp

## Video  (momento surto, faixa larga 21:9 na tela)

    /video/surto-loop.mp4   obrigatorio
    /video/surto-loop.webm  opcional, versao mais leve

Gere no Firefly em 16:9 1080p e use assim mesmo, o corte para a faixa
larga acontece sozinho na tela. Sem audio, o video roda mudo em loop.

## Video do rosto que se monta (secao Isto e um surto, scrub por scroll)

Este e o video principal, o que se monta no rosto conforme voce rola,
no estilo da referencia. Destino: /video/surto-face.mp4

Como gerar no Firefly Video:
1. Suba a foto do rosto (public/img/gallery/05.webp) como primeiro quadro
   ou como Structure Reference. Camera estatica, Motion intensity baixa.
2. Proporcao 16:9, 1080p, 5 segundos.
3. Prompt:

   Static locked camera on a human face in a deep black studio, front view.
   Over the clip a matte black carbon fiber neuro headband assembles onto the
   head piece by piece, a neon chartreuse green light line C6FF00 ignites along
   the band, then a magenta FF2E88 glitch fractures across the face at the end.
   Slow controlled transformation, no camera movement, cinematic, high contrast,
   film grain, no text, no logos.

Importante para o scrub ficar liso: me mande o arquivo depois de gerar que
eu reencodo com todos os quadros como keyframe e ligo na secao. Comeca em
rosto limpo e termina no pico magenta, uma transformacao continua.
