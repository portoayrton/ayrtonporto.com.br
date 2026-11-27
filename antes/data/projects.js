/*
  Ayrton Porto — banco de projetos
  Para adicionar um trabalho, copie um bloco e edite os campos.
  - video: MP4 em assets/video/ — usado no hover e no player
  - start: segundo em que o preview do hover começa (e o quadro de capa do card)
  - featured: true = aparece em destaque na home (cards grandes)
  - instagram: link do post completo
  - stills: segundos depois do start para as 3 imagens da página do projeto (pode ser negativo: antes do start)
  - focus: (opcional) object-position do vídeo no card e nos stills, ex. "50% 18%" — vídeo vertical com
    pessoa em pé: sobe o corte para a cabeça não ficar fora do card 16:10
*/
const v = (slug) => `../assets/video/${slug}.mp4`;
const ig = (code) => `https://www.instagram.com/p/${code}/`;

window.AP_CATEGORIES = ["Documentário", "Drone", "Moda", "Cultura", "Interiores", "Publicidade", "Evento"];

window.AP_REEL = v("reel");

window.AP_PROJECTS = [
  {
    slug: "encantados",
    stills: [0, 7, 10],
    silent: true,                     // sem trilha de áudio (o post é o doc inteiro): esconde "Ativar som"
    title: "Encantados",
    category: "Documentário",
    year: 2026,
    client: "Estúdio D · Zagaia",
    director: "Rozana Trilha (direção criativa)",
    role: "Cinegrafia",
    award: "Estúdio D · Zagaia · Agência Greenlight",
    video: v("encantados"),
    start: 1,
    featured: true,
    instagram: ig("DVty3nBEjAu"),
    quotes: [],
    description: "A Cidade Encantada dos Botos, contada por Ercília e Carina Desana em Novo Airão (AM). Um curta de 5 minutos e um teaser horizontal."
  },
  {
    slug: "spfw-2026",
    stills: [0, 3.5, 7],
    title: "SPFW 2026",
    category: "Moda",
    year: 2026,
    client: "Com André Porto",
    director: "André Porto",
    role: "Captação, Edição",
    award: "São Paulo Fashion Week",
    video: v("spfw-2026"),
    start: 4,
    featured: true,
    instagram: ig("DesK1ruupXq"),
    quotes: [],
    description: "A São Paulo Fashion Week vista de perto: desfiles da Foz e do Apartamento 03, bastidores e uma moda que valoriza o fazer manual."
  },
  {
    slug: "parintins-de-cima",
    stills: [1, 5, 9],
    title: "Parintins de cima",
    category: "Drone",
    year: 2026,
    client: "Projeto autoral",
    director: "Ayrton Porto",
    role: "Drone, Color",
    award: "O post mais curtido do perfil",
    video: v("parintins-de-cima"),
    start: 1,
    featured: true,
    vertical: true,
    instagram: ig("DZqaVm_xrEm"),
    quotes: [],
    description: "Voo de drone pela ilha, do Bumbódromo ao pôr do sol no rio, com o antes e o depois da correção de cor."
  },
  {
    slug: "festival-de-parintins",
    stills: [0, 5, 7],
    title: "Festival de Parintins",
    category: "Cultura",
    year: 2025,
    client: "Feira D",
    director: "Ayrton Porto",
    role: "Captação, Edição",
    award: "",
    video: v("festival-de-parintins"),
    start: 0.3,
    vertical: true,
    instagram: ig("DZ53Y90BraG"),
    quotes: [],
    description: "A temporada da Feira D na ilha durante o festival: o rio, a cidade, as pessoas e a cultura do boi-bumbá."
  },
  {
    slug: "casacor-sp-2025",
    stills: [1, 5, 8],
    title: "CasaCor SP 2025",
    category: "Interiores",
    year: 2025,
    client: "Baniwa Studio",
    director: "André Porto",
    role: "Captação, Edição",
    award: "",
    video: v("casacor-sp-2025"),
    start: 1,
    vertical: true,
    instagram: ig("DKX8i5qJnNu"),
    quotes: [],
    description: "Série de 3 vídeos com André Porto a convite da Baniwa Studio: 10 ambientes da CasaCor, arquitetos e curadoria de design."
  },
  {
    slug: "pelmex",
    stills: [0, 2, 5],
    title: "Pelmex+",
    category: "Publicidade",
    year: 2025,
    client: "Pelmex+ · Feira D",
    director: "Ayrton Porto",
    role: "Captação, Edição",
    award: "",
    video: v("pelmex"),
    start: 6,
    vertical: true,
    instagram: ig("DLVox7BPXTe"),
    quotes: [],
    description: "Reel de marca para a Pelmex+, parceira da Feira D em Parintins."
  },
  {
    slug: "maiori-casa",
    stills: [0, 4, 7],
    title: "Maiori Casa",
    category: "Evento",
    year: 2025,
    client: "Maiori Casa Manaus",
    director: "Ayrton Porto",
    role: "Cobertura, Edição",
    award: "",
    video: v("maiori-casa"),
    start: 1,
    vertical: true,
    instagram: ig("DKfqVvmx1rt"),
    quotes: [],
    description: "Cobertura do evento de chegada da Maiori Casa em Manaus, com arquitetos convidados."
  },
  {
    slug: "bw-curadoria-por-tras",
    stills: [0, 4.9, 9.8],
    title: "Curadoria SP · Por trás das peças",
    category: "Interiores",
    year: 2026,
    client: "BW.Estúdio",
    director: "André Porto",
    role: "Videomaker, Editor",
    award: "",
    video: v("bw-curadoria-por-tras"),
    start: 1,
    vertical: true,
    instagram: "https://www.instagram.com/bwestudioam/reel/Deu6TazRpZU/",
    quotes: [],
    description: "O olhar atento por trás das peças que chegam à BW Estúdio: a curadoria em São Paulo em busca de novidades que conversam com a essência da marca."
  },
  {
    slug: "bw-curadoria-formas",
    stills: [0, 2.4, 6.5],
    title: "Curadoria SP · Formas e texturas",
    category: "Interiores",
    year: 2026,
    client: "BW.Estúdio",
    director: "André Porto",
    role: "Videomaker, Editor",
    award: "",
    video: v("bw-curadoria-formas"),
    start: 1.6,
    vertical: true,
    instagram: "https://www.instagram.com/bwestudioam/reel/Dexbx7LRJZi/",
    quotes: [],
    description: "Formas, texturas e criações que despertam o olhar na curadoria SP 2026, as novidades que chegam ao showroom da BW Estúdio."
  },
  {
    slug: "bw-curadoria-novas",
    stills: [0, 3.9, 7.8],
    title: "Curadoria SP · Novas escolhas",
    category: "Interiores",
    year: 2026,
    client: "BW.Estúdio",
    director: "André Porto",
    role: "Videomaker, Editor",
    award: "",
    video: v("bw-curadoria-novas"),
    start: 1,
    vertical: true,
    instagram: "https://www.instagram.com/bwestudioam/reel/DezvjPNxX95/",
    quotes: [],
    description: "Novas escolhas, novas possibilidades: o resultado da curadoria BW em São Paulo, a caminho do showroom em Manaus."
  },
  {
    slug: "bw-olhar-trailer",
    stills: [0, 4, 9.7],
    title: "O Olhar BW · Trailer",
    category: "Interiores",
    year: 2026,
    client: "BW.Estúdio",
    director: "André Porto",
    role: "Videomaker, Editor",
    award: "",
    video: v("bw-olhar-trailer"),
    start: 1,
    vertical: true,
    instagram: "https://www.instagram.com/bwestudioam/reel/DY8EUstBdSG/",
    quotes: [],
    description: "Abertura da série O Olhar BW: André Porto mostra como a curadoria da BW Estúdio seleciona artistas, obras e composições."
  },
  {
    slug: "bw-olhar-ep1",
    stills: [0, 3.3, 9.8],
    title: "O Olhar BW · Ep. 1 Casas quentes",
    category: "Interiores",
    year: 2026,
    client: "BW.Estúdio",
    director: "André Porto",
    role: "Videomaker, Editor",
    award: "",
    video: v("bw-olhar-ep1"),
    start: 1,
    vertical: true,
    instagram: "https://www.instagram.com/bwestudioam/reel/DZNaXXcgNNM/",
    quotes: [],
    description: "As \"casas quentes\": ambientes que ganham personalidade com objetos afetivos, memórias e peças que contam histórias."
  },
  {
    slug: "bw-olhar-ep2",
    stills: [-7, -3, 0],
    title: "O Olhar BW · Ep. 2 Transparência",
    category: "Interiores",
    year: 2026,
    client: "BW.Estúdio",
    director: "André Porto",
    role: "Videomaker, Editor",
    award: "",
    video: v("bw-olhar-ep2"),
    start: 8.5,
    vertical: true,
    focus: "50% 18%",               // enquadramento do corte no card/stills (object-position): sobe para não cortar a cabeça
    instagram: "https://www.instagram.com/bwestudioam/reel/DZnfUFPxqNG/",
    quotes: [],
    description: "A transparência como elemento de composição: peças de acrílico que criam leveza, camadas e profundidade no ambiente."
  },
  {
    slug: "bw-olhar-ep3",
    stills: [0, 2, 7],
    title: "O Olhar BW · Ep. 3 Matéria e textura",
    category: "Interiores",
    year: 2026,
    client: "BW.Estúdio",
    director: "André Porto",
    role: "Videomaker, Editor",
    award: "",
    video: v("bw-olhar-ep3"),
    start: 4.5,
    vertical: true,
    instagram: "https://www.instagram.com/bwestudioam/reel/DaD8XDUx3I4/",
    quotes: [],
    description: "Como materiais e texturas despertam sensações, revelam intenções e dão identidade às peças."
  },
  {
    slug: "bw-olhar-ep4",
    stills: [0, 4, 8],
    title: "O Olhar BW · Ep. 4 Arte brasileira",
    category: "Interiores",
    year: 2026,
    client: "BW.Estúdio",
    director: "André Porto",
    role: "Videomaker, Editor",
    award: "",
    video: v("bw-olhar-ep4"),
    start: 1,
    vertical: true,
    instagram: "https://www.instagram.com/bwestudioam/reel/DaVkaZXhcvh/",
    quotes: [],
    description: "Artistas brasileiros cujas obras traduzem diferentes olhares, referências e narrativas da arte produzida no Brasil."
  },
  {
    slug: "bw-olhar-ep5",
    stills: [0, 1.5, 3.5],
    title: "O Olhar BW · Ep. 5 Procedência",
    category: "Interiores",
    year: 2026,
    client: "BW.Estúdio",
    director: "André Porto",
    role: "Videomaker, Editor",
    award: "",
    video: v("bw-olhar-ep5"),
    start: 7.5,
    vertical: true,
    focus: "50% 20%",               // enquadramento do corte no card/stills (object-position): sobe para não cortar a cabeça
    instagram: "https://www.instagram.com/bwestudioam/reel/Dav5gIexbK6/",
    quotes: [],
    description: "A importância da procedência e de uma curadoria que valoriza histórias, processos e artistas."
  },
  {
    slug: "bw-olhar-ep6",
    stills: [0, 3, 8],
    title: "O Olhar BW · Ep. 6 Palavras",
    category: "Interiores",
    year: 2026,
    client: "BW.Estúdio",
    director: "André Porto",
    role: "Videomaker, Editor",
    award: "",
    video: v("bw-olhar-ep6"),
    start: 3.5,
    vertical: true,
    focus: "50% 15%",               // enquadramento do corte no card/stills (object-position): sobe para não cortar a cabeça
    instagram: "https://www.instagram.com/bwestudioam/reel/Da6FlU0xw2K/",
    quotes: [],
    description: "Peças que usam palavras, frases e mensagens como linguagem, transformando o design em comunicação."
  }
];

window.AP_CLIENTS = [
  "Estúdio D", "Instituto Zagaia", "Agência Greenlight", "Feira D",
  "Baniwa Studio", "Pelmex+", "Maiori Casa", "BW.Estúdio"
];
