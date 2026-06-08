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
  reviews: {
    heading: 'Reseñas',
    summary: { rating: '4,6', count: 131, source: 'Google' },
    items: [
      { author: 'Opinión en Google', rating: 5, text: 'Son muy buenas profesionales. He quedado muy contenta, son muy amables.' },
      { author: 'Opinión en Google', rating: 5, text: 'Peluquería muy profesional, trato agradable y educado. Yo y mi familia hace tiempo que vamos.' },
      { author: 'Opinión en Google', rating: 5, text: 'Mi experiencia, desde hace unos 10 años, es genial: siempre salgo perfecta.' },
      { author: 'Opinión en Google', rating: 5, text: 'Destacar la sensibilidad que muestran con personas de atención especial. Las mechas balayage, perfectas.' },
      { author: 'Opinión en Google', rating: 5, text: 'Todo perfecto como siempre: profesionalidad, dedicación, amabilidad, cercanía… Te sientes como en casa.' },
      { author: 'Opinión en Google', rating: 5, text: 'Los tres peluqueros son increíbles: te escuchan de verdad y te aconsejan, tratan tu pelo con mimo.' },
    ],
  },
  visit: { heading: 'Visítanos', addressLabel: 'Dirección', hoursLabel: 'Horario', contactLabel: 'Contacto' },
};
