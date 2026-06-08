export const business = {
  name: 'Perruqueria Entrepelos',
  shortName: 'Entrepelos',
  street: 'Carrer de Carles Martí i Vila, 13',
  city: 'Sant Boi de Llobregat',
  postalCode: '08830',
  region: 'Barcelona',
  country: 'ES',
  phone: '+34936400576',
  whatsapp: '', // TODO-CLIENT: el telèfon és fix; afegir mòbil de WhatsApp si n'hi ha
  email: 'hola@entrepelos.cat', // TODO-CLIENT: email de contacto real
  geo: { lat: 41.3482106, lng: 2.0383487 },
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Carrer+de+Carles+Mart%C3%AD+i+Vila+13,+08830+Sant+Boi+de+Llobregat&output=embed',
  mapsUrl: 'https://maps.app.goo.gl/?q=Peluquer%C3%ADa+Entrepelos+Sant+Boi',
  rating: { value: '4.6', count: 131 },
  socials: { instagram: '', facebook: '' }, // TODO-CLIENT
  // Horari segons Google. TODO-CLIENT: confirmar (especialment dissabte).
  hours: [
    { key: 'tueThu', time: '09:00–13:00' },
    { key: 'fri', time: '09:00–19:00' },
    { key: 'sat', time: '09:00–16:00' },
    { key: 'sunMon', time: null },
  ],
  url: 'https://entrepelos.cat',
} as const;
