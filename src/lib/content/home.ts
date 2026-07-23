/**
 * home.ts — Conteudo unico da home.
 *
 * Toda copy e todo caminho de imagem da home vive aqui.
 * Para trocar um texto: edite a string.
 * Para subir uma foto: coloque o arquivo no caminho indicado em `src`
 * dentro de /public e ele aparece sozinho no lugar do marcador.
 */

export type Slot = {
  src: string;
  alt: string;
  ratio: string; // ex: "3 / 4"
  label?: string;
};

export const nav = {
  wordmark: "SURTO",
  links: [
    { href: "/", label: "Inicio" },
    { href: "/produto", label: "Produto" },
    { href: "/tecnologia", label: "Tecnologia" },
    { href: "/estados", label: "Estados" },
    { href: "/reservar", label: "Reservar" },
  ],
  menuImages: [
    { src: "/img/hero.webp", alt: "SURTO em uso", ratio: "3 / 4" },
    { src: "/img/product.webp", alt: "O dispositivo", ratio: "3 / 4" },
    { src: "/img/lifestyle.webp", alt: "Sessao de foco", ratio: "3 / 4" },
    { src: "/img/app.webp", alt: "O app", ratio: "3 / 4" },
  ] as Slot[],
  tagline: "wearable neural de foco",
  email: "contato@surto.co",
};

export const hero = {
  eyebrow: "wearable neural de foco",
  subtitle: "Desligue o mundo. Ligue você.",
  support:
    "78 gramas de fibra de carbono na sua cabeca. Zero botoes. Ele le o seu cerebro e mata o ruido.",
  nextLabel: "Proximo estado",
  nextValue: "Gama",
  since: "leitura neural ao vivo",
  marqueeItems: [
    "desligue o mundo. ligue você.",
    "calma é pra quem desistiu.",
    "78g. zero botoes.",
  ],
  scrollCue: "role para disparar",
  bg: { src: "/img/hero.webp", alt: "", ratio: "16 / 9" } as Slot,
};

// Galeria horizontal fixada. Fotos de campanha com legenda.
// Blocos do tipo "quote" viram frase gigante do manifesto entre as fotos.
export type GalleryItem =
  | { type: "photo"; src: string; alt: string; ratio: string; place: string; year: string; peak?: boolean }
  | { type: "quote"; text: string; sign?: string };

export const gallery: GalleryItem[] = [
  { type: "photo", src: "/img/gallery/01.webp", alt: "Sessao em bloco longo", ratio: "3 / 4", place: "Alfa", year: "aquecimento" },
  { type: "photo", src: "/img/gallery/02.webp", alt: "O ruido comeca a cair", ratio: "4 / 3", place: "Ruido", year: "caindo" },
  { type: "quote", text: "Você não está cansado. Você está sitiado.", sign: "manifesto" },
  { type: "photo", src: "/img/gallery/03.webp", alt: "A tarefa fica nitida", ratio: "3 / 4", place: "Beta", year: "tracao" },
  { type: "photo", src: "/img/gallery/04.webp", alt: "Duas horas viram dez minutos", ratio: "4 / 3", place: "Sessao", year: "02:00:00" },
  { type: "photo", src: "/img/gallery/05.webp", alt: "O pico gama", ratio: "3 / 4", place: "Gama", year: "surto", peak: true },
  { type: "quote", text: "A gente não vende calma. Calma é pra quem desistiu." },
  { type: "photo", src: "/img/gallery/06.webp", alt: "Fibra de carbono, 78 gramas", ratio: "4 / 3", place: "78g", year: "carbono" },
  { type: "photo", src: "/img/gallery/07.webp", alt: "Zero botoes", ratio: "3 / 4", place: "Botoes", year: "0" },
];

// Duas grandes secoes tipograficas.
export const showcase = [
  {
    kicker: "a maquina",
    word1: "O",
    word2: "Produto",
    copy: "Uma faixa de fibra de carbono que pesa menos que um baralho. Sem tela, sem botao, sem desculpa. Voce poe na cabeca e o mundo abaixa o volume.",
    href: "/produto",
    hrefLabel: "ver o produto",
    img: { src: "/img/showcase/produto.webp", alt: "O dispositivo SURTO", ratio: "3 / 4" } as Slot,
  },
  {
    kicker: "o metodo",
    word1: "A",
    word2: "Tecnologia",
    copy: "Seis eletrodos leem sua atividade cerebral em tempo real. Alfa aquece, beta puxa, gama detona. O magenta so acende quando voce chega la.",
    href: "/tecnologia",
    hrefLabel: "ver a tecnologia",
    img: { src: "/img/showcase/tecnologia.webp", alt: "Leitura neural em tempo real", ratio: "3 / 4" } as Slot,
  },
];

// Momento de video: o surto visual no meio da pagina.
export const surtoBreak = {
  eyebrow: "o pico",
  title: "Isto e um surto.",
  copy: "Duas horas passam como dez minutos. Quando acontece, você sente. E a tela também.",
  video: {
    // Peca gerada no Motion (Mosaic), reencodada em all-keyframes p/ scrub liso.
    mp4: "/video/surto-face.mp4" as string | undefined,
    webm: undefined as string | undefined,
    poster: "/img/gallery/05.webp",
  },
};

// Arquivo de estados: grade com troca de imagem no hover.
export const statesArchive = {
  eyebrow: "arquivo de sessoes",
  title1: "Escala",
  title2: "Neural",
  copy: "Do aquecimento ao surto, cada sessao registrada e um salto de estado. Passe o cursor e veja o pico de cada uma.",
  ctaLabel: "ver a tecnologia",
  ctaHref: "/tecnologia",
  items: [
    { name: "Aquecimento", tag: "Alfa", base: "/img/states/alfa.webp", hover: "/img/states/alfa-peak.webp", ratio: "1 / 1" },
    { name: "Tracao", tag: "Beta", base: "/img/states/beta.webp", hover: "/img/states/beta-peak.webp", ratio: "1 / 1" },
    { name: "Surto", tag: "Gama", base: "/img/states/gama.webp", hover: "/img/states/gama-peak.webp", ratio: "1 / 1" },
    { name: "Bloco longo", tag: "Sessao", base: "/img/states/bloco.webp", hover: "/img/states/bloco-peak.webp", ratio: "1 / 1" },
    { name: "Madrugada", tag: "Sessao", base: "/img/states/noite.webp", hover: "/img/states/noite-peak.webp", ratio: "1 / 1" },
    { name: "Vespera", tag: "Sessao", base: "/img/states/vespera.webp", hover: "/img/states/vespera-peak.webp", ratio: "1 / 1" },
    { name: "Deadline", tag: "Pico", base: "/img/states/deadline.webp", hover: "/img/states/deadline-peak.webp", ratio: "1 / 1" },
    { name: "Codigo", tag: "Beta", base: "/img/states/codigo.webp", hover: "/img/states/codigo-peak.webp", ratio: "1 / 1" },
  ],
};

export const reserve = {
  eyebrow: "primeira leva",
  title1: "Reserve",
  title2: "o seu",
  copy: "Producao fechada em numero curto. Quem entra agora recebe antes de todo mundo e nunca mais espera fila.",
  ctaLabel: "reservar agora",
  ctaHref: "/reservar",
  images: [
    { src: "/img/reserve/01.webp", alt: "SURTO edicao de lancamento", ratio: "4 / 5" },
    { src: "/img/reserve/02.webp", alt: "Detalhe em fibra de carbono", ratio: "4 / 5" },
    { src: "/img/reserve/03.webp", alt: "Packaging", ratio: "4 / 5" },
    { src: "/img/reserve/04.webp", alt: "O dispositivo na mao", ratio: "4 / 5" },
  ] as Slot[],
};

export const partners = {
  eyebrow: "quem usa",
  title1: "Feito",
  title2: "pra quem produz",
  copy: "Gente que trabalha em blocos longos e sabe o preco de perder o fio: dev, escritor, pesquisador, designer, trader.",
  ctaLabel: "ver a tecnologia",
  ctaHref: "/tecnologia",
  logos: [
    "/img/partners/01.svg",
    "/img/partners/02.svg",
    "/img/partners/03.svg",
    "/img/partners/04.svg",
    "/img/partners/05.svg",
    "/img/partners/06.svg",
    "/img/partners/07.svg",
    "/img/partners/08.svg",
  ],
};

export const social = {
  eyebrow: "no territorio",
  title1: "O que",
  title2: "acontece",
  images: [
    { src: "/img/social/01.webp", alt: "Territorio SURTO", ratio: "1 / 1" },
    { src: "/img/social/02.webp", alt: "Territorio SURTO", ratio: "1 / 1" },
    { src: "/img/social/03.webp", alt: "Territorio SURTO", ratio: "1 / 1" },
    { src: "/img/social/04.webp", alt: "Territorio SURTO", ratio: "1 / 1" },
    { src: "/img/social/05.webp", alt: "Territorio SURTO", ratio: "1 / 1" },
    { src: "/img/social/06.webp", alt: "Territorio SURTO", ratio: "1 / 1" },
  ] as Slot[],
  follow: "siga o sinal",
  links: [
    { label: "Instagram", href: "https://www.instagram.com/surto.co" },
    { label: "YouTube", href: "https://www.youtube.com/@surto.co" },
    { label: "TikTok", href: "https://www.tiktok.com/@surto.co" },
    { label: "X", href: "https://x.com/surtoco" },
  ],
};

export const footer = {
  statement: "A marca nunca pede licenca.",
  pagesLabel: "paginas",
  followLabel: "siga o sinal",
  signup: "entrar na lista",
  email: "contato@surto.co",
  emailLabel: "contato comercial",
  copyright: "Territorio ficticio. Peca de portfolio.",
  legal: [
    { label: "Privacidade", href: "#" },
    { label: "Termos", href: "#" },
  ],
};
