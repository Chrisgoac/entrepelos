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
  reviews: {
    heading: 'Ressenyes',
    summary: { rating: '4,6', count: 131, source: 'Google' },
    items: [
      { author: 'Opinió a Google', rating: 5, text: 'Són molt bones professionals. He quedat molt contenta, són molt amables.' },
      { author: 'Opinió a Google', rating: 5, text: 'Perruqueria molt professional, tracte agradable i educat. Jo i la meva família fa temps que hi anem.' },
      { author: 'Opinió a Google', rating: 5, text: 'La meva experiència, des de fa uns 10 anys, és genial: sempre surto perfecta.' },
      { author: 'Opinió a Google', rating: 5, text: 'Cal destacar la sensibilitat que mostren amb persones d\'atenció especial. Les metxes balayage, perfectes.' },
      { author: 'Opinió a Google', rating: 5, text: 'Tot perfecte com sempre: professionalitat, dedicació, amabilitat, proximitat… Et sents com a casa.' },
      { author: 'Opinió a Google', rating: 5, text: 'Els tres perruquers són increïbles: t\'escolten de debò i t\'aconsellen, tracten el teu cabell amb cura.' },
    ],
  },
  visit: { heading: 'Visita\'ns', addressLabel: 'Adreça', hoursLabel: 'Horari', contactLabel: 'Contacte' },
};
