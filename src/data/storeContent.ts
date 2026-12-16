import { CareTip, NewsArticle, StoreProduct } from '../types';

export const HAPPY_SHOP_INFO = {
  name: 'Happy Shop',
  address: 'Rua Tasso Fujita, 54 – Sala 06, Centro, Barueri - SP',
  phoneDisplay: '(11)930141652',
  phoneHref: 'tel:+5511930141652',
  logoUrl: '/assets/aistudio/Happy_shop_db9d0c11.jpg',
};

export const FLASH_DEAL: StoreProduct = {
  id: 'flash-kit-magsafe',
  name: 'Kit Proteção Total MagSafe: Capinha Armor + Power Bank Magnético + Cabo Trançado',
  category: 'Capinhas',
  compatibility: 'iPhone 13 ao 16 Pro Max · Linha Galaxy S24/S25',
  description:
    'Combo completo da semana em oferta relâmpago na Happy Shop. Inclui capinha translúcida anti-impacto com anel magnético integrado, bateria portátil por indução e cabo USB-C reforçado.',
  highlights: [
    'Bordas elevadas de 1,8 mm para proteção da tela e câmeras',
    'Alinhamento magnético preciso para carregamento sem fio',
    'Power bank compacto com carregamento rápido de 20W',
    'Garantia de troca imediata na loja física em Barueri',
  ],
  originalPrice: 249.9,
  promoPrice: 149.9,
  coinsEarned: 150,
  imageUrl: '/src/assets/images/hero_flash_deal_1797380218353.jpg',
  tag: 'Oferta Relâmpago',
};

export const NOVELTIES: StoreProduct[] = [
  {
    id: 'nov-capinhas-matte',
    name: 'Linha Color Matte & Translúcida MagSafe',
    category: 'Capinhas',
    compatibility: 'iPhone e Samsung Galaxy',
    description:
      'Acabamento aveludado anti-marcas de dedo com traseira fosca resistente a riscos e botões metálicos independentes.',
    highlights: [
      'Revestimento interno em microfibra macia',
      'Compatível com carregadores magnéticos Qi2',
      'Disponível em Azul Cobalto, Amarelo Solar e Grafite',
    ],
    originalPrice: 79.9,
    promoPrice: 59.9,
    coinsEarned: 60,
    imageUrl: '/src/assets/images/novidade_capinhas_coloridas_1797380219377.jpg',
    tag: 'Novidade',
  },
  {
    id: 'nov-tablet-folio',
    name: 'Capa Folio Executiva + Suporte Alumínio para Tablet',
    category: 'Tablets',
    compatibility: 'iPad 10ª/11ª ger., iPad Air e Galaxy Tab S9/S10',
    description:
      'Proteção integral para trabalho e estudos com compartimento dedicado para caneta stylus e suporte articulado em alumínio.',
    highlights: [
      'Tampa magnética com função Smart Wake/Sleep',
      'Base giratória e ângulos ergonômicos para digitação',
      'Tecido externo resistente a respingos',
    ],
    originalPrice: 169.9,
    promoPrice: 129.9,
    coinsEarned: 130,
    imageUrl: '/src/assets/images/novidade_tablet_acessorios_1797380219709.jpg',
    tag: 'Novidade',
  },
  {
    id: 'nov-pelicula-suporte',
    name: 'Película 3D Borda Infinita + Suporte Anel Magnético',
    category: 'Películas & Suportes',
    compatibility: 'Todos os modelos atuais',
    description:
      'Vidro temperado 9H com cobertura ponta a ponta e aplicação profissional gratuita na loja, acompanhado de suporte articulado de mesa.',
    highlights: [
      'Transparência cristalina sem distorção de cores',
      'Camada oleofóbica que reduz marcas de gordura',
      'Instalação sem bolhas feita na hora em nossa loja',
    ],
    originalPrice: 64.9,
    promoPrice: 44.9,
    coinsEarned: 45,
    imageUrl: '/src/assets/images/oferta_pelicula_suporte_1797380220040.jpg',
    tag: 'Novidade',
  },
];

export const WEEKLY_OFFERS: StoreProduct[] = [
  FLASH_DEAL,
  ...NOVELTIES,
  {
    id: 'sem-kit-gan-fone',
    name: 'Carregador Turbo GaN 65W + Fone Bluetooth True Wireless',
    category: 'Carregamento & Áudio',
    compatibility: 'Universal USB-C · iOS e Android',
    description:
      'Combo ideal para quem precisa de energia rápida no dia a dia e áudio limpo com estojo compacto de carregamento rápido.',
    highlights: [
      'Tecnologia GaN que reduz aquecimento durante a recarga',
      'Duas saídas (USB-C PD + USB-A QC) para carregar dois aparelhos',
      'Fones com até 24h de autonomia somando o estojo',
    ],
    originalPrice: 219.9,
    promoPrice: 159.9,
    coinsEarned: 160,
    imageUrl: '/src/assets/images/oferta_fone_carregador_1797380219721.jpg',
    tag: 'Oferta da Semana',
  },
  {
    id: 'sem-combo-tablet-estudo',
    name: 'Combo Tablet Proteção: Capa Folio + Película Fosca Paperlike',
    category: 'Tablets',
    compatibility: 'iPad, Galaxy Tab e Xiaomi Pad',
    description:
      'Conjunto pensado para anotações com caneta digital e leitura confortável sem reflexos, protegendo frente e verso do tablet.',
    highlights: [
      'Película com textura leve que melhora a precisão da caneta',
      'Cantos reforçados contra impactos em mochilas',
      'Aplicação gratuita presencial em Barueri',
    ],
    originalPrice: 189.9,
    promoPrice: 139.9,
    coinsEarned: 140,
    imageUrl: '/src/assets/images/novidade_tablet_acessorios_1797380219709.jpg',
    tag: 'Oferta da Semana',
  },
];

export const MOBILE_NEWS: NewsArticle[] = [
  {
    id: 'news-flagships-2026',
    category: 'Lançamentos Smartphones',
    publishedAt: 'Edição Atual',
    readTime: '3 min de leitura',
    title: 'Novos celulares ultrafinos chegam com anel magnético Qi2 nativo e câmeras salientes',
    summary:
      'A geração atual consolida corpos mais finos em titânio e alumínio, exigindo capinhas com borda elevada no módulo de lentes e compatibilidade magnética precisa.',
    fullText: [
      'Os principais lançamentos de smartphones trouxeram módulos de câmera ainda mais avançados e espessura reduzida, tornando a proteção estrutural indispensável desde o primeiro dia de uso.',
      'Outro destaque é a adoção ampla do padrão Qi2 de carregamento magnético sem fio também fora do ecossistema Apple. Para aproveitar carregadores por indução e carteiras magnéticas sem perder eficiência, vale optar por capinhas com anel magnético alinhado e espessura calibrada.',
      'Na Happy Shop, já recebemos as novas linhas de capinhas anti-impacto e películas 3D compatíveis com os lançamentos mais recentes, com instalação gratuita na loja.',
    ],
    imageUrl: '/src/assets/images/noticia_lancamento_mobile_1797380219830.jpg',
  },
  {
    id: 'news-tablets-amoled',
    category: 'Lançamentos Tablets',
    publishedAt: 'Edição Atual',
    readTime: '2 min de leitura',
    title: 'Tablets com telas AMOLED de 120Hz ganham espaço para estudo e trabalho híbrido',
    summary:
      'Modelos intermediários e avançados agora contam com suporte a caneta de baixa latência e recarga rápida acima de 45W via USB-C.',
    fullText: [
      'Os novos tablets lançados para produtividade móvel vêm substituindo notebooks em reuniões e faculdades graças às telas de alto brilho e autonomia superior a 12 horas.',
      'Com displays maiores e mais finos, o transporte na mochila exige atenção redobrada: uma capa folio rígida evita pressões pontuais sobre o painel AMOLED, enquanto suportes articulados em alumínio previnem dores cervicais durante longas sessões de estudo.',
      'Também recomendamos carregadores GaN certificados para entregar os 45W a 65W reais com segurança térmica.',
    ],
    imageUrl: '/src/assets/images/novidade_tablet_acessorios_1797380219709.jpg',
  },
  {
    id: 'news-carregamento-gan',
    category: 'Tendências & Acessórios',
    publishedAt: 'Edição Atual',
    readTime: '2 min de leitura',
    title: 'Carregadores GaN e cabos trançados com chip E-Marker viram padrão de durabilidade',
    summary:
      'Entenda por que fontes de nitreto de gálio esquentam menos e protegem a saúde da bateria do seu celular e tablet a longo prazo.',
    fullText: [
      'Substituir fontes antigas por carregadores GaN (Nitreto de Gálio) reduz drasticamente o calor transferido para a bateria do aparelho durante a recarga rápida.',
      'Além da fonte, o cabo faz toda a diferença: modelos com revestimento em nylon trançado e conector reforçado resistem a milhares de dobras e garantem entrega estável de corrente sem oscilações.',
    ],
    imageUrl: '/src/assets/images/oferta_fone_carregador_1797380219721.jpg',
  },
  {
    id: 'news-peliculas-privacidade',
    category: 'Proteção de Tela',
    publishedAt: 'Edição Atual',
    readTime: '2 min de leitura',
    title: 'Películas 3D de vidro temperado evoluem para manter brilho e leitor biométrico rápido',
    summary:
      'Novas camadas ópticas eliminam reflexos exagerados e preservam a resposta do sensor ultrassônico sob a tela nos aparelhos atuais.',
    fullText: [
      'Quem utiliza desbloqueio por digital na tela já notou que películas muito espessas ou antigas podem prejudicar a leitura biométrica.',
      'A nova geração de vidro temperado 3D combina dureza 9H contra riscos com espessura ultrafina e cola óptica uniforme, mantendo a sensibilidade ao toque intacta e protegendo as bordas curvas.',
    ],
    imageUrl: '/src/assets/images/oferta_pelicula_suporte_1797380220040.jpg',
  },
];

export const CARE_TIPS: CareTip[] = [
  {
    id: 'tip-impacto',
    index: '01',
    title: 'Escolha capinhas com borda elevada e absorção nos cantos',
    summary:
      'Mais de 70% das trincas acontecem quando o aparelho cai de quina. Capinhas com bolsões de ar internos e relevo frontal protegem a tela e as lentes.',
    checklist: [
      'Verifique se a borda frontal fica ao menos 1 mm acima da película',
      'Prefira molduras com relevo individual ou aro protetor para as câmeras',
      'Troque capinhas ressecadas ou folgadas que já perderam elasticidade',
    ],
  },
  {
    id: 'tip-bateria',
    index: '02',
    title: 'Preserve a bateria usando fontes certificadas e evitando calor',
    summary:
      'Altas temperaturas aceleram o desgaste químico da bateria. Evite carregar sob o travesseiro, no painel do carro ao sol ou com cabos genéricos.',
    checklist: [
      'Use carregadores Turbo GaN com proteção contra sobrecarga',
      'Evite jogos pesados enquanto o aparelho carrega na tomada',
      'Mantenha o nível entre 20% e 85% no uso diário sempre que possível',
    ],
  },
  {
    id: 'tip-limpeza',
    index: '03',
    title: 'Faça limpeza semanal da capinha e da porta USB-C',
    summary:
      'Poeira e areia presas entre o aparelho e a capinha funcionam como lixa na traseira do celular, além de causar mau contato no conector de carga.',
    checklist: [
      'Retire a capinha uma vez por semana e limpe com pano de microfibra',
      'Lave capinhas de silicone apenas com sabão neutro e seque à sombra',
      'Nunca use objetos metálicos para limpar fiapos da entrada do carregador',
    ],
  },
  {
    id: 'tip-tablet',
    index: '04',
    title: 'Proteja a tela do tablet contra pressão na mochila',
    summary:
      'Tablets têm grande área de vidro e chassi fino. Transportá-los soltos junto a cadernos ou chaves pode gerar micro-riscos ou torção da carcaça.',
    checklist: [
      'Utilize capa folio com tampa frontal firme que cubra toda a tela',
      'Combine com película 3D ou fosca para evitar arranhões de caneta',
      'Apoie em suporte rígido na mesa para manter boa circulação de ar',
    ],
  },
  {
    id: 'tip-cabos',
    index: '05',
    title: 'Não dobre a ponta do cabo durante o uso na tomada',
    summary:
      'Puxar o celular pelo fio ou apoiar o aparelho em pé sobre o conector entorta os pinos internos do cabo e desgasta a entrada de carregamento.',
    checklist: [
      'Prefira cabos trançados com reforço flexível próximo ao plugue',
      'Segure sempre pelo corpo do conector ao desconectar da parede ou celular',
      'Evite usar extensões frouxas que causam faíscas e queda de tensão',
    ],
  },
];

const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

export function getThreeDayHighlight(referenceDate: Date = new Date()): {
  news: NewsArticle;
  tip: CareTip;
  daysRemaining: number;
} {
  const utcMidnightMs = Date.UTC(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate(),
  );
  const cycleNumber = Math.floor(utcMidnightMs / THREE_DAYS_MS);
  const dayInCycle = Math.floor((utcMidnightMs % THREE_DAYS_MS) / (24 * 60 * 60 * 1000));

  return {
    news: MOBILE_NEWS[cycleNumber % MOBILE_NEWS.length],
    tip: CARE_TIPS[cycleNumber % CARE_TIPS.length],
    daysRemaining: 3 - dayInCycle,
  };
}
