export const business = {
  name: 'Perruqueria Entrepelos',
  shortName: 'Entrepelos',
  street: 'Carrer Example, 0', // TODO-CLIENT: dirección real
  city: 'Sant Boi de Llobregat',
  postalCode: '08830',
  region: 'Barcelona',
  country: 'ES',
  phone: '+34000000000', // TODO-CLIENT: teléfono real
  whatsapp: '+34000000000', // TODO-CLIENT
  email: 'hola@entrepelos.cat', // TODO-CLIENT: email de contacto
  geo: { lat: 41.3459, lng: 2.0376 }, // TODO-CLIENT: coordenadas exactas
  mapsEmbedUrl: 'https://www.google.com/maps?q=Sant+Boi+de+Llobregat&output=embed',
  socials: { instagram: '', facebook: '' }, // TODO-CLIENT
  hours: [
    { day: 'Dt–Dv', time: '09:00–20:00' },
    { day: 'Ds', time: '09:00–14:00' },
    { day: 'Dg–Dl', time: 'Tancat' },
  ],
  url: 'https://entrepelos.cat',
} as const;
