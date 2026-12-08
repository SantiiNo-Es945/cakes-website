export type MenuItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  category: 'torta' | 'postre';
};

export type PriceTier = {
  price: number;
  portions: number;
};

export const menuItems: MenuItem[] = [
  {
    id: 'tres-leches-vainilla',
    name: 'Tres Leches de Vainilla',
    category: 'torta',
    description:
      'Delicado bizcocho de vainilla bañado en tres leches, con una textura suave, húmeda e irresistible.',
    image: '/images/tres-leches-vainilla.jpeg',
  },
  {
    id: 'carlota-durazno',
    name: 'Carlota de Durazno',
    category: 'torta',
    description:
      'Suave, cremosa y delicadamente dulce, con el delicioso sabor del durazno que la convierte en un postre fresco e irresistible.',
    image: '/images/carlota-durazno.jpeg',
  },
  {
    id: 'torta-vaso',
    name: 'Torta en vaso',
    category: 'postre',
    description: 'Delicioso postre que consta de capas de bizcocho y relleno.',
    image: '/images/torta-vaso.jpeg',
  },
];

export const priceTiers: PriceTier[] = [
  {
    portions: 5,
    price: 55000,
  },
  {
    portions: 10,
    price: 89000,
  },
  {
    portions: 20,
    price: 149000,
  },
];

export function formatPrice(price: number) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(price);
}
