import duploSmashImg from '../assets/images/duplo_smash_trufado.png';
import smokedBrisketImg from '../assets/images/smoked_brisket_onion.png';
import classicoSaladImg from '../assets/images/classico_brasa_salad.png';
import batataRusticaImg from '../assets/images/batata_rustica_alecrim_1795789148589.jpg';
import coxinhasBrisketImg from '../assets/images/coxinhas_brisket_defumado_1795789148980.jpg';
import choppIpaImg from '../assets/images/chopp_ipa_artesanal_1795789148831.jpg';
import type { AddonOption, MenuItem, PillarItem, ReviewItem } from '../types/order';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'duplo-smash-trufado',
    name: 'Duplo Smash Trufado',
    heroTitle: 'DUPLO SMASH TRUFADO & BACON ARTESANAL',
    shortDesc: 'Crosta de Maillard e aioli trufado',
    description:
      'Dois smash burgers de Angus ultra prensados, queijo cheddar inglês derretido, tiras crocantes de bacon artesanal e aioli de trufas brancas no pão brioche amanteigado.',
    price: 44.9,
    category: 'smash',
    categoryLabel: 'Smash Burgers',
    weightLabel: '180g (2x 90g)',
    tag: 'Mais Pedido',
    tagVariant: 'amber',
    image: duploSmashImg,
    customizableDoneness: true,
    allergens: ['Glúten', 'Lactose', 'Ovo'],
    calories: '780 kcal',
  },
  {
    id: 'smoked-brisket-onion',
    name: 'Smoked Brisket & Onion',
    heroTitle: 'BRISKET DEFUMADO 12H NO PIT SMOKER',
    shortDesc: 'Onion rings & queijo provolone',
    description:
      'Hambúrguer bovino grelhado coberto com generosa porção de peito bovino desfiado e defumado em lenha de macieira, barbecue rústico, anéis de cebola crocantes e jalapeños.',
    price: 48.9,
    category: 'defumados',
    categoryLabel: 'Defumados',
    weightLabel: '210g Total',
    tag: '12h Pit Smoke',
    tagVariant: 'crimson',
    image: smokedBrisketImg,
    customizableDoneness: true,
    allergens: ['Glúten', 'Lactose'],
    calories: '840 kcal',
  },
  {
    id: 'classico-brasa-salad',
    name: 'Clássico Brasa Salad',
    heroTitle: 'CLÁSSICO BRASA CHEESE SALADA',
    shortDesc: 'Tomate caqui e picles da casa',
    description:
      'Smash duplo de Angus com alface Batavia crocante, fatia espessa de tomate caqui maduro, queijo americano cremoso cascateando e lâminas de picles artesanal agridoce de pepino.',
    price: 38.9,
    category: 'smash',
    categoryLabel: 'Smash Burgers',
    weightLabel: '160g',
    tag: 'Hortifruti Fresco',
    tagVariant: 'olive',
    image: classicoSaladImg,
    customizableDoneness: true,
    allergens: ['Glúten', 'Lactose', 'Mostarda'],
    calories: '650 kcal',
  },
  {
    id: 'batata-rustica-alecrim',
    name: 'Batata Rústica ao Alecrim & Páprica',
    heroTitle: 'BATATA RÚSTICA AO ALECRIM',
    shortDesc: 'Batata Asterix com casca e maionese verde',
    description:
      'Corte rústico artesanal frito em duas temperaturas para casca crocante e miolo aveludado. Finalizada com flor de sal, alecrim fresco e páprica defumada espanhola.',
    price: 24.9,
    category: 'acompanhamentos',
    categoryLabel: 'Acompanhamentos',
    weightLabel: '320g Porção',
    image: batataRusticaImg,
    customizableDoneness: false,
    allergens: ['Ovo (na maionese verde)'],
    calories: '420 kcal',
  },
  {
    id: 'coxinhas-brisket-defumado',
    name: 'Coxinhas de Brisket Defumado',
    heroTitle: 'COXINHAS DE BRISKET DEFUMADO',
    shortDesc: 'Sem massa · 100% recheio de peito bovino',
    description:
      '6 mini coxinhas sem massa, feitas exclusivamente com carne de peito bovino defumada por 12 horas e queijo cremoso empanadas em farinha Panko ultra crocante.',
    price: 29.9,
    category: 'acompanhamentos',
    categoryLabel: 'Acompanhamentos',
    weightLabel: '6 Unidades',
    image: coxinhasBrisketImg,
    customizableDoneness: false,
    allergens: ['Glúten', 'Lactose', 'Ovo'],
    calories: '510 kcal',
  },
  {
    id: 'chopp-ipa-artesanal',
    name: 'Chopp American IPA Artesanal',
    heroTitle: 'CHOPP AMERICAN IPA ARTESANAL',
    shortDesc: 'Torneira fresca 0°C · Citra & Mosaic',
    description:
      'Cerveja viva com duplo dry hopping de lúpulos Citra e Mosaic. Notas cítricas intensas de maracujá e pinho que cortam perfeitamente a gordura da carne e do queijo.',
    price: 22.0,
    category: 'bebidas',
    categoryLabel: 'Cervejas & Chopp',
    weightLabel: '500ml Growler',
    image: choppIpaImg,
    customizableDoneness: false,
    allergens: ['Glúten (Cevada)'],
    calories: '215 kcal',
  },
];

export const HERO_FEATURED_IDS = [
  'duplo-smash-trufado',
  'smoked-brisket-onion',
  'classico-brasa-salad',
];

export const ADDON_OPTIONS: AddonOption[] = [
  { id: 'bacon-artesanal', name: 'Bacon Artesanal Defumado', price: 6.5 },
  { id: 'cheddar-ingles', name: 'Cheddar Inglês Extra', price: 5.5 },
  { id: 'maionese-verde', name: 'Maionese Verde da Casa (60ml)', price: 3.5 },
  { id: 'cebola-caramelizada', name: 'Cebola Caramelizada no Bourbon', price: 4.5 },
];

export const PILLARS: PillarItem[] = [
  {
    id: 'blend',
    kicker: 'Blend de Raça',
    title: '180g de Angus Fresco',
    description:
      'Equilíbrio exato entre peito e costela bovina fresca. Moída todos os dias às 16h para preservar a umidade e o colágeno da carne.',
    icon: 'beef',
  },
  {
    id: 'maillard',
    kicker: 'Reação de Maillard',
    title: '280°C na Chapa de Ferro',
    description:
      'Alta condutividade térmica para prensagem milimétrica. O resultado é aquela crostinha rendada super caramelizada e suculência interna intacta.',
    icon: 'flame',
  },
  {
    id: 'brioche',
    kicker: 'Pão & Fermentação',
    title: 'Brioche Selado na Manteiga',
    description:
      'Massa de fermentação natural de 36 horas com manteiga de garrafa. Acomoda os sucos da carne sem desmanchar até a última mordida.',
    icon: 'wheat',
  },
  {
    id: 'smoker',
    kicker: 'Pit Smoker Lenha',
    title: 'Defumação em Macieira',
    description:
      'Nosso bacon artesanal cura por 7 dias e defuma em lenha frutífera. Molhos autorais preparados do zero sem corantes ou espessantes.',
    icon: 'smoke',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    initials: 'MG',
    author: 'Marcelo Guimarães',
    source: 'Cliente Verificado · Pedido via Delivery',
    quote:
      '"A crosta do smash burger é inacreditável. O pão chega quentinho e sequinho, sem ficar empapado. Melhor hambúrguer que comi em São Paulo nos últimos anos!"',
    rating: 5,
  },
  {
    id: 'rev-2',
    initials: 'CL',
    author: 'Camila Lima',
    source: 'Local Guide · Google Reviews',
    quote:
      '"O Brisket Defumado com as onion rings é uma obra de arte. Você sente o aroma da defumação de longe. As coxinhas de brisket também são obrigatórias!"',
    rating: 5,
  },
  {
    id: 'rev-3',
    initials: 'FA',
    author: 'Felipe Albuquerque',
    source: 'Cliente Verificado · Pedido no Balcão',
    quote:
      '"Entrega super rápida em 25 minutos. A batata rústica ainda veio super crocante e a maionese verde é espetacular. Ganharam um cliente fiel com certeza."',
    rating: 5,
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function getStoreStatus(): { isOpen: boolean; label: string } {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours() + now.getMinutes() / 60;

  if (day === 1) {
    return { isOpen: false, label: 'Descanso da Brasa (Fechado)' };
  }
  // 18h às 23:30 (ou 00:30 sex/sab)
  if (day >= 2 && day <= 4) {
    const open = hour >= 18 && hour <= 23.5;
    return { isOpen: open, label: open ? 'Chapa Acesa Agora' : 'Cozinha Fechada' };
  }
  if (day === 5 || day === 6) {
    const open = hour >= 18 || hour <= 0.5;
    return { isOpen: open, label: open ? 'Chapa Acesa Agora' : 'Cozinha Fechada' };
  }
  if (day === 0) {
    const open = hour >= 18 && hour <= 23;
    return { isOpen: open, label: open ? 'Chapa Acesa Agora' : 'Cozinha Fechada' };
  }
  return { isOpen: true, label: 'Chapa Acesa Agora' };
}
