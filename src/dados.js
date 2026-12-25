export const WHATSAPP = 'https://api.whatsapp.com/send/?phone=5568992523482&text&type=phone_number&app_absent=0'

const img = (nome) => `/images/home/${nome}`

export const SOLUCOES = [
  {
    id: 'mentoria-ames',
    nome: 'Mentoria AMES',
    area: 'Estratégia e gestão',
    titulo: 'Estratégia para escalar com margem',
    texto: 'Para donos de e-commerce que já faturam e querem crescer com o Método AMES.',
    itens: ['Mais vendas', 'Mais lucro', 'Recompra'],
    acao: 'Conhecer a Mentoria AMES',
    href: '/educacao',
    foto: { src: img('painel-ames.webp'), fechada: '47% 44%', aberta: '50% 39%' },
    logo: { claro: '/images/logo-mentoria.svg', escuro: img('logo-mentoria-escuro.svg'), w: 195, h: 20 },
  },
  {
    id: 'trafego-pago',
    nome: 'W3 Tráfego Pago',
    area: 'Mídia paga',
    titulo: 'Mídia que vai além de “apertar botões”',
    texto: 'Gestão estratégica que analisa a sua venda ponta a ponta.',
    itens: ['Custo controlado', 'Estrutura de funil', 'ROAS consistente', 'Conversão'],
    acao: 'Conhecer a W3 Tráfego Pago',
    href: 'https://w3trafegopago.com.br/',
    foto: { src: img('painel-trafego.webp'), fechada: '59% 54%', aberta: '50% 52%' },
    logo: { claro: '/images/logo-trafego.svg', escuro: img('logo-trafego-escuro.svg'), w: 195, h: 26 },
  },
  {
    id: 'w3-marketplace',
    nome: 'W3 Marketplace',
    area: 'Canais de venda',
    titulo: 'O braço que falta nos marketplaces',
    texto: 'Nosso time de especialistas estrutura anúncios e campanhas nos principais canais do Brasil.',
    itens: ['Mercado Livre', 'Shopee', 'Shein', 'TEMU'],
    acao: 'Conhecer a W3 Marketplace',
    href: '/marketplace',
    foto: { src: img('painel-marketplace.webp'), fechada: '55% 47%', aberta: '50% 36%' },
    logo: { claro: '/images/logo-marketplace.svg', escuro: img('logo-marketplace-escuro.svg'), w: 195, h: 23 },
  },
  {
    id: 'w3bsite',
    nome: 'W3bsite',
    area: 'Lojas e sites',
    titulo: 'Loja com cara de marca grande, feita para vender',
    texto: 'Cada loja é desenhada do zero, construída leve e entregue pronta para receber tráfego.',
    itens: ['Lojas Shopify', 'Sites e landing pages', 'Plataformas sob medida'],
    acao: 'Conhecer a W3bsite',
    href: 'https://www.w3bsite.com.br/',
    foto: { src: img('painel-w3bsite.webp'), fechada: '43% 49%', aberta: '50% 42%' },
    logo: { claro: img('logo-w3bsite-claro.webp'), escuro: img('logo-w3bsite-escuro.webp'), w: 480, h: 87 },
  },
  {
    id: 'w3bots',
    nome: 'W3bots',
    area: 'Bots com IA',
    titulo: 'Uma equipe de IA para operar seu e-commerce',
    texto: 'Relatórios, análises e catálogo com bots especializados. Nada muda na loja sem sua aprovação.',
    itens: ['Analista de Ads', 'Analista de Loja', 'Catalogador', 'Anunciante', 'Atendente'],
    acao: 'Conhecer o W3bots',
    href: 'https://w3bots-landing-ten.vercel.app/',
    foto: { src: img('painel-w3bots.webp'), fechada: '43% 47%', aberta: '50% 48%' },
    logo: { claro: img('logo-w3bots-claro.webp'), escuro: img('logo-w3bots-escuro.webp'), w: 256, h: 56 },
  },
]

// As âncoras #solucoes, #quem-somos, #cases e #contato também são usadas pelo menu do /blog.
export const NAVEGACAO = [
  { rotulo: 'Soluções', href: '#solucoes' },
  { rotulo: 'Quem somos', href: '#quem-somos' },
  { rotulo: 'Resultados', href: '#cases' },
  { rotulo: 'Propósito', href: '#proposito' },
]
