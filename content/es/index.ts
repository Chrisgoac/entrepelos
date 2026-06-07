import type { SiteContent } from '../types';

export const es: SiteContent = {
  hero: { heading: 'Entrepelos', subheading: 'Donde cada corte cuenta una historia.' },
  about: {
    heading: 'Sobre nosotros',
    paragraphs: [
      'En Entrepelos cuidamos tu cabello con la dedicación de una peluquería de barrio y la mirada de un salón moderno.',
      'Un espacio unisex donde te sentirás como en casa, con profesionales que escuchan lo que necesitas.',
    ],
  },
  services: {
    heading: 'Servicios y precios',
    categories: [
      { title: 'Cabello', items: [
        { name: 'Corte y peinado', price: '18 €' },
        { name: 'Corte + lavado + secado', price: '24 €' },
      ]},
      { title: 'Color', items: [
        { name: 'Coloración completa', price: 'desde 35 €' },
        { name: 'Mechas / balayage', price: 'desde 55 €' },
      ]},
    ],
  },
  gallery: { heading: 'Galería', images: [
    { src: '/gallery/placeholder-1.jpg', alt: 'Interior del salón Entrepelos' },
    { src: '/gallery/placeholder-2.jpg', alt: 'Trabajo de color' },
    { src: '/gallery/placeholder-3.jpg', alt: 'Corte y peinado' },
  ]},
  reviews: { heading: 'Reseñas', items: [
    { author: 'María', text: 'El mejor trato del barrio. Siempre salgo encantada.' },
  ]},
  visit: { heading: 'Visítanos', addressLabel: 'Dirección', hoursLabel: 'Horario', contactLabel: 'Contacto' },
};
