/* =========================================================
   NNGG PP LATINA — DATOS Y CONFIGURACIÓN CENTRAL
   ---------------------------------------------------------
   👉 EDITA AQUÍ todo el contenido del sitio.
   No hace falta tocar el HTML para actualizar noticias,
   eventos, mesas, redes sociales o datos de la sede.
   Los valores marcados con  ⚠️ REVISAR  son de ejemplo:
   sustitúyelos por los reales antes de publicar.
   ========================================================= */

window.CONFIG = {
  /* ---- Identidad ---- */
  nombre: "Nuevas Generaciones",
  distrito: "Latina",
  nombreCompleto: "Nuevas Generaciones del Partido Popular de Latina",
  lema: "La juventud que construye el futuro de Latina",

  /* ---- Contacto / Sede de distrito  ⚠️ REVISAR ---- */
  email: "latina@nuevasgeneraciones.es",          // ⚠️ REVISAR
  telefono: "+34 600 000 000",                      // ⚠️ REVISAR
  whatsapp: "34600000000",                          // ⚠️ REVISAR (sin + ni espacios)
  sede: {
    nombre: "Sede del PP · Distrito de Latina",
    direccion: "Av. de Portugal, 00 — 28011 Madrid", // ⚠️ REVISAR
    horario: "Lunes a viernes, 18:00 – 21:00",        // ⚠️ REVISAR
    // Coordenadas aproximadas del distrito de Latina (Madrid). Ajusta a tu sede real.
    lat: 40.4042,
    lng: -3.7386
  },

  /* ---- Formularios ----
     Para recibir inscripciones por correo sin servidor, crea un formulario
     gratuito en https://formspree.io y pega aquí tu endpoint.
     Mientras esté vacío, los formularios funcionan en MODO DEMO (no envían). */
  formEndpoint: "",   // ej: "https://formspree.io/f/xxxxxx"

  /* ---- Enlace oficial para afiliarse a NNGG ---- */
  urlAfiliacion: "https://www.nuevasgeneraciones.es/afiliate", // ⚠️ REVISAR

  /* ---- Redes sociales  ⚠️ REVISAR (pon vuestras URLs reales) ---- */
  redes: [
    { tipo: "ig", nombre: "Instagram", usuario: "@nngglatina",     url: "https://instagram.com/" , clase:"bg-ig" },
    { tipo: "x",  nombre: "X (Twitter)", usuario: "@nngglatina",   url: "https://x.com/" ,          clase:"bg-x"  },
    { tipo: "tt", nombre: "TikTok",    usuario: "@nngglatina",      url: "https://tiktok.com/" ,     clase:"bg-tt" },
    { tipo: "fb", nombre: "Facebook",  usuario: "NNGG Latina",      url: "https://facebook.com/" ,   clase:"bg-fb" },
    { tipo: "yt", nombre: "YouTube",   usuario: "NNGG Latina",      url: "https://youtube.com/" ,    clase:"bg-yt" },
    { tipo: "wa", nombre: "WhatsApp",  usuario: "Canal de difusión",url: "https://wa.me/34600000000", clase:"bg-wa" }
  ],

  /* ---- Cifras del hero (edítalas) ---- */
  stats: [
    { valor: "+150", etiqueta: "Afiliados y simpatizantes" },
    { valor: "21",   etiqueta: "Barrios de Latina" },
    { valor: "+30",  etiqueta: "Actividades al año" }
  ]
};

/* =========================================================
   NOTICIAS  (las más recientes primero)
   ========================================================= */
window.NOTICIAS = [
  {
    id: "n1",
    titulo: "NNGG Latina arranca el curso político con nuevas incorporaciones",
    fecha: "2026-11-24",
    categoria: "Organización",
    resumen: "Celebramos la primera reunión del curso con decenas de jóvenes del distrito dispuestos a implicarse en la vida pública de Latina.",
    cuerpo: "Este fin de semana hemos dado el pistoletazo de salida al nuevo curso político con una asamblea abierta en la que han participado afiliados y nuevos simpatizantes. Presentamos las líneas de trabajo para los próximos meses: mesas informativas en los barrios, formación interna y propuestas para la juventud del distrito.",
    destacada: true
  },
  {
    id: "n2",
    titulo: "Recogida solidaria de alimentos en los barrios de Latina",
    fecha: "2026-11-10",
    categoria: "Social",
    resumen: "Nuestros voluntarios participan un año más en la campaña de recogida de alimentos para las familias del distrito.",
    cuerpo: "La solidaridad es uno de los pilares de Nuevas Generaciones. Durante toda la semana hemos colaborado con asociaciones vecinales en la recogida de alimentos no perecederos. Gracias a todos los que habéis colaborado."
  },
  {
    id: "n3",
    titulo: "Jornada de formación: cómo participar en política municipal",
    fecha: "2026-10-28",
    categoria: "Formación",
    resumen: "Organizamos un taller práctico para jóvenes interesados en conocer de cerca el funcionamiento de los ayuntamientos y las juntas de distrito.",
    cuerpo: "La formación es clave para construir una militancia preparada. En esta jornada abordamos el funcionamiento de la Junta Municipal de Latina, cómo se elaboran los presupuestos participativos y cómo cualquier joven puede hacer llegar sus propuestas."
  },
  {
    id: "n4",
    titulo: "Valoramos las propuestas para la juventud en los presupuestos",
    fecha: "2026-10-15",
    categoria: "Propuestas",
    resumen: "Analizamos las partidas destinadas a instalaciones deportivas, empleo joven y ocio alternativo en el distrito.",
    cuerpo: "Desde NNGG Latina hacemos un seguimiento de las inversiones previstas para el distrito y trasladamos a nuestros representantes las necesidades reales de los jóvenes: más zonas deportivas, apoyo al primer empleo y espacios de ocio seguros."
  }
];

/* =========================================================
   EVENTOS  (próximos). Formato fecha: AAAA-MM-DD
   ========================================================= */
window.EVENTOS = [
  {
    id: "e1",
    titulo: "Asamblea abierta de afiliados",
    fecha: "2026-12-12",
    hora: "19:00",
    lugar: "Sede PP Latina",
    tipo: "Reunión",
    descripcion: "Reunión mensual para planificar las actividades del distrito. Abierta a simpatizantes."
  },
  {
    id: "e2",
    titulo: "Mesa informativa — Mercado de Aluche",
    fecha: "2026-12-14",
    hora: "11:00",
    lugar: "Plaza de Aluche",
    tipo: "Mesa",
    descripcion: "Punto de encuentro con los vecinos para escuchar sus propuestas y dar a conocer NNGG."
  },
  {
    id: "e3",
    titulo: "Charla: Empleo joven y emprendimiento",
    fecha: "2026-12-19",
    hora: "18:30",
    lugar: "Centro Cultural (por confirmar)",
    tipo: "Formación",
    descripcion: "Mesa redonda con jóvenes emprendedores del distrito y orientación para el primer empleo."
  },
  {
    id: "e4",
    titulo: "Comida de Navidad de NNGG Latina",
    fecha: "2026-12-21",
    hora: "14:00",
    lugar: "Por confirmar",
    tipo: "Convivencia",
    descripcion: "Cerramos el año compartiendo un rato con todo el equipo. ¡Te esperamos!"
  }
];

/* =========================================================
   MESAS INFORMATIVAS (ubicaciones en el mapa)
   lat/lng: coordenadas. estado: "proxima" | "habitual"
   ========================================================= */
window.MESAS = [
  {
    id: "m1",
    nombre: "Plaza de Aluche",
    barrio: "Aluche",
    fecha: "Sábado 14 dic · 11:00",
    estado: "proxima",
    descripcion: "Mesa informativa junto al intercambiador. Recogida de propuestas vecinales.",
    lat: 40.3858, lng: -3.7549
  },
  {
    id: "m2",
    nombre: "Mercado de Los Mostenses (Lucero)",
    barrio: "Lucero",
    fecha: "Sábado 21 dic · 11:00",
    estado: "proxima",
    descripcion: "Punto de encuentro con comerciantes y vecinos del barrio de Lucero.",
    lat: 40.4005, lng: -3.7472
  },
  {
    id: "m3",
    nombre: "Parque de Las Cruces",
    barrio: "Las Águilas",
    fecha: "Punto habitual · fines de semana",
    estado: "habitual",
    descripcion: "Presencia habitual los fines de semana. Actividades para familias.",
    lat: 40.3790, lng: -3.7690
  },
  {
    id: "m4",
    nombre: "Avenida de los Poblados",
    barrio: "Puerta del Ángel",
    fecha: "Punto habitual",
    estado: "habitual",
    descripcion: "Zona de reparto de información y conversación con los vecinos.",
    lat: 40.4085, lng: -3.7320
  }
];

/* =========================================================
   FORO — HILOS DE EJEMPLO (visualización pública)
   La publicación real requiere identificarse (ver foro.js).
   ========================================================= */
window.HILOS_FORO = [
  {
    id: "f1",
    categoria: "Propuestas",
    titulo: "Más iluminación y seguridad en el Parque de las Cruces",
    autor: "Lucía G.",
    fecha: "2026-11-20",
    mensaje: "Propongo que desde NNGG impulsemos una petición formal para mejorar la iluminación del parque. Muchos vecinos lo usan al salir de trabajar y de noche está muy oscuro.",
    respuestas: 7, likes: 23
  },
  {
    id: "f2",
    categoria: "Eventos",
    titulo: "¿Organizamos un torneo de fútbol sala entre barrios?",
    autor: "Dani M.",
    fecha: "2026-11-18",
    mensaje: "Sería una forma genial de atraer a gente joven y darnos a conocer. Podríamos montarlo en las pistas municipales. ¿Quién se apunta a organizarlo?",
    respuestas: 14, likes: 41
  },
  {
    id: "f3",
    categoria: "Formación",
    titulo: "Recursos para entender el presupuesto municipal",
    autor: "Equipo NNGG Latina",
    fecha: "2026-11-12",
    mensaje: "Dejamos por aquí material de la última jornada de formación para quien no pudo asistir. Cualquier duda, preguntad en este hilo.",
    respuestas: 3, likes: 18
  },
  {
    id: "f4",
    categoria: "General",
    titulo: "Presentaos: ¿de qué barrio sois?",
    autor: "Equipo NNGG Latina",
    fecha: "2026-11-05",
    mensaje: "Abrimos este hilo para que la gente nueva se presente. Contadnos de qué barrio sois y qué temas os preocupan del distrito. ¡Bienvenidos!",
    respuestas: 28, likes: 55
  }
];

/* Categorías del foro (con recuento calculado en foro.js) */
window.CATEGORIAS_FORO = ["General", "Propuestas", "Eventos", "Formación", "Social"];
