// Fuente única de datos del centro — cambiar aquí se propaga a toda la web.

export const withBase = (path: string) => {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const [rawPath, hash] = path.split('#');
  const cleanPath = rawPath.replace(/^\//, '');
  const isAsset = /\.[a-z0-9]+$/i.test(cleanPath);
  const normalized =
    !cleanPath || isAsset || cleanPath.endsWith('/')
      ? cleanPath
      : `${cleanPath}/`;
  return `${base}${normalized}${hash ? `#${hash}` : ''}`;
};

export const SITE = {
  name: 'Beta 8 Center',
  psychologist: 'Santiago Navarro Zamora',
  credential: 'Psicólogo General Sanitario',
  colegiadoNum: 'CV17765',
  colegio: 'Colegio Oficial de Psicólogos de la Comunitat Valenciana',
  colegioSiglas: 'COPCV',
  copcvUrl: 'https://www.cop-cv.org/',
  colegiadoImg: withBase('/colegiado-santiago-navarro.jpg'),
  colegiadoImgAlt:
    'Sello del Colegio Oficial de Psicólogos de la Comunitat Valenciana acreditando a Santiago Navarro como colegiado CV17765',
  lema: 'Comprender lo que te ocurre es el primer paso para poder cambiarlo',
  description:
    'Beta 8 Center, centro de psicología en Valencia. Terapia individual, infanto-juvenil, online, neurodivergencia (TDAH, TEA y altas capacidades) y orientación familiar. Atención presencial y online con cita previa.',

  // Contacto — variables fáciles de actualizar
  phone: '+34 611 694 648', // teléfono y WhatsApp del centro
  phoneRaw: '+34611694648',
  email: 'beta8center@gmail.com',
  whatsappMsg: 'Hola%2C%20me%20gustar%C3%ADa%20pedir%20m%C3%A1s%20informaci%C3%B3n.',

  // Sede (NAP unificado)
  address: 'C/ Gandía 10',
  neighborhood: 'Extramurs',
  postalCode: '46007',
  city: 'Valencia',
  region: 'Valencia',
  addressFull: 'C/ Gandía 10, Extramurs, 46007 Valencia',
  hours: 'Lunes a viernes, de 16:00 a 20:30 (con cita previa)',
  geo: {
    latitude: 39.4688416,
    longitude: -0.3834492,
  },
  localFoto: withBase('/fotos/local-beta8-900.webp'),
  localFoto600: withBase('/fotos/local-beta8-600.webp'),
  localFotoAlt:
    'Fachada del centro Beta 8 Psicología en la calle Gandía de Valencia, con el rótulo de servicios junto a la puerta',
  mapsEmbedSrc:
    'https://maps.google.com/maps?q=Calle+Gandia+10+46007+Valencia+Spain&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapsLink:
    'https://www.google.com/maps/place/Beta+8+center/@39.4688416,-0.3834492,17z/data=!3m1!4b1!4m6!3m5!1s0xd604fefdfb9a383:0xf62f5e1e5adc72f9!8m2!3d39.4688416!4d-0.3834492!16s%2Fg%2F11_22jpr0w',
  googleRating: 4.9,
  googleReviewCount: 18,

  // SEO / Open Graph
  // URL pública de la web: sale de `site` + `base` en astro.config.mjs (sin barra final)
  url: new URL(import.meta.env.BASE_URL, import.meta.env.SITE).href.replace(/\/$/, ''),
  businessId: `${new URL(import.meta.env.BASE_URL, import.meta.env.SITE).href.replace(/\/$/, '')}/#business`,
  personId: `${new URL(import.meta.env.BASE_URL, import.meta.env.SITE).href.replace(/\/$/, '')}/#psychologist`,
  ogImage: withBase('/og-beta8.jpg'),
  logo: withBase('/marca/logo-beta8-principal.png'),
  photo: withBase('/fotos/santiago-navarro-retrato-900.webp'),

  // Analítica (GA4): Measurement ID de la propiedad Beta 8 Center
  ga4Id: import.meta.env.PUBLIC_GA4_ID ?? 'G-EPGTE1E2KS',

  // Legal — titular: persona física (sin NIF publicado, a petición del cliente)
  fiscalName: 'Santiago Navarro Zamora',
  fiscalAddress: 'C/ Gandía 10, Extramurs, 46007 Valencia',

  // Formulario de contacto — Web3Forms reenvía cada mensaje a beta8center@gmail.com
  // (la clave es pública por diseño: solo sirve para enviar a ese correo)
  formEndpoint: 'https://api.web3forms.com/submit',
  formAccessKey: 'a63c5b38-3dc9-4507-907e-694c002428a9',

  // Precios
  priceEstimulacion: 40,
  priceSesion: 55,
  priceFamiliar: 65,
} as const;

export type Servicio = {
  slug: string;
  titulo: string;
  subtitulo: string;
  descripcionBreve: string;
  icono: string;
};

export const SERVICIOS: Servicio[] = [
  {
    slug: 'terapia-individual',
    titulo: 'Terapia individual',
    subtitulo: 'Un espacio para comprender lo que estás viviendo',
    descripcionBreve:
      'Acompañamiento personalizado para adultos que atraviesan dificultades emocionales, ansiedad, baja autoestima o procesos de cambio vital.',
    icono: 'person',
  },
  {
    slug: 'terapia-infanto-juvenil',
    titulo: 'Terapia infanto-juvenil',
    subtitulo: 'Acompañando el desarrollo emocional de niños y adolescentes',
    descripcionBreve:
      'Intervención especializada para niños y adolescentes con dificultades emocionales, conductuales, sociales o académicas.',
    icono: 'child',
  },
  {
    slug: 'terapia-online',
    titulo: 'Terapia online',
    subtitulo: 'La misma calidad terapéutica, estés donde estés',
    descripcionBreve:
      'Sesiones por videollamada con la misma rigurosidad y confidencialidad que la modalidad presencial, desde cualquier lugar.',
    icono: 'video',
  },
  {
    slug: 'neurodivergencia',
    titulo: 'Neurodivergencia',
    subtitulo: 'Comprender tu forma de funcionar es el primer paso para empezar a cuidarte',
    descripcionBreve:
      'Intervención especializada en TDAH, TEA y altas capacidades. Comprender tu perfil y construir estrategias que se adapten realmente a tu vida.',
    icono: 'brain',
  },
  {
    slug: 'orientacion-padres',
    titulo: 'Orientación a madres y padres',
    subtitulo: 'Herramientas para comprender, acompañar y educar mejor',
    descripcionBreve:
      'Estrategias educativas eficaces y respetuosas para afrontar límites, conductas difíciles, rutinas y conflictos cotidianos de la crianza.',
    icono: 'family',
  },
  {
    slug: 'terapia-familiar',
    titulo: 'Terapia familiar',
    subtitulo: 'Mejorar la comunicación para fortalecer las relaciones',
    descripcionBreve:
      'Espacio donde cada miembro de la familia puede expresarse y trabajar conjuntamente para encontrar nuevas formas de relacionarse.',
    icono: 'home',
  },
  {
    slug: 'estimulacion-cognitiva-funciones-ejecutivas',
    titulo: 'Estimulación cognitiva y funciones ejecutivas',
    subtitulo: 'Entrenar cómo atiendes, recuerdas y te organizas',
    descripcionBreve:
      'Sesiones para trabajar la atención, la memoria, la velocidad de procesamiento, la flexibilidad mental y el control de impulsos, con ejercicios adaptados a tu perfil y estrategias para el día a día.',
    icono: 'focus',
  },
];
