/**
 * Datos de negocio de LaClinic — FUENTE ÚNICA DE VERDAD.
 * Todo lo marcado con TODO es un placeholder: reemplázalo por los datos reales
 * antes de publicar (afecta al copy, al schema JSON-LD y a los enlaces de WhatsApp).
 */
export const site = {
  name: 'LaClinic',
  tagline: 'Estética avanzada',
  url: 'https://www.laclinic.pe', // TODO dominio real
  city: 'Lima', // TODO ciudad real (se usa en H1, títulos SEO y schema)
  district: 'San Borja',
  country: 'PE',
  street: 'Av. Primavera 939',
  postalCode: '15037',
  address: 'Av. Primavera 939, San Borja 15037',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Primavera+939,+San+Borja+15037,+Lima',
  phoneDisplay: '+51 900 000 000', // TODO teléfono real
  phoneE164: '+51900000000', // TODO
  whatsapp: '51900000000', // TODO número de WhatsApp sin "+" ni espacios
  email: 'citas@laclinic.pe', // TODO
  hours: [
    { days: 'Lunes a viernes', time: '9:00 – 20:00', schema: 'Mo-Fr 09:00-20:00' },
    { days: 'Sábados', time: '9:00 – 14:00', schema: 'Sa 09:00-14:00' },
  ], // TODO horarios reales
  socials: {
    instagram: 'https://www.instagram.com/', // TODO
    facebook: 'https://www.facebook.com/', // TODO
    tiktok: 'https://www.tiktok.com/', // TODO
  },
  medicalDirector: {
    name: 'Dra. Naty', // TODO nombre y apellido completos
    role: 'Médico cirujano · Directora médica',
    license: 'CMP 00000', // TODO número de colegiatura real
  },
};

export const waLink = (msg = 'Hola LaClinic, quiero agendar una evaluación.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const nav = [
  { label: 'Promociones', href: '#promociones' },
  { label: 'Rostro', href: '#cat-facial' },
  { label: 'Piel', href: '#cat-piel' },
  { label: 'Cuerpo', href: '#cat-corporal' },
  { label: 'Depilación Láser', href: '#cat-laser-bienestar' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Médicos', href: '#equipo' },
  { label: 'Contacto', href: '#contacto' },
];
