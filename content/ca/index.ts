import type { SiteContent } from '../types';

export const ca: SiteContent = {
  hero: { heading: 'Entrepelos', subheading: 'On cada tall explica una història.' },
  about: {
    heading: 'Sobre nosaltres',
    paragraphs: [
      'A Entrepelos cuidem el teu cabell amb la dedicació d\'una perruqueria de barri i la mirada d\'un saló modern.',
      'Un espai unisex on et sentiràs com a casa, amb professionals que escolten el que necessites.',
    ],
  },
  services: {
    heading: 'Serveis i preus',
    categories: [
      { title: 'Cabell', items: [
        { name: 'Tall i pentinat', price: '18 €' },
        { name: 'Tall + rentat + assecat', price: '24 €' },
      ]},
      { title: 'Color', items: [
        { name: 'Coloració completa', price: 'des de 35 €' },
        { name: 'Metxes / balayage', price: 'des de 55 €' },
      ]},
    ],
  },
  gallery: { heading: 'Galeria', images: [
    { src: '/gallery/placeholder-1.jpg', alt: 'Interior del saló Entrepelos' },
    { src: '/gallery/placeholder-2.jpg', alt: 'Treball de color' },
    { src: '/gallery/placeholder-3.jpg', alt: 'Tall i pentinat' },
  ]},
  reviews: { heading: 'Ressenyes', items: [
    { author: 'Maria', text: 'El millor tracte del barri. Sempre surto encantada.' },
  ]},
  visit: { heading: 'Visita\'ns', addressLabel: 'Adreça', hoursLabel: 'Horari', contactLabel: 'Contacte' },
};
