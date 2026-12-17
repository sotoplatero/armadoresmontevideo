import type { Metadata, Site, Socials } from "@types";

export const SITE: Site = {
  TITLE: "Armador de Muebles a Domicilio en Montevideo · En el Día desde $400",
  DESCRIPTION: "Armador de muebles a domicilio en el día: roperos, camas, racks y escritorios desde $400. Traslado gratis en la mayoría de los barrios y garantía de 30 días.",
  EMAIL: "contacto@armadoresmontevideo.uy",
  NUM_POSTS_ON_HOMEPAGE: 6,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

// Perfiles externos para el campo sameAs del schema (señales de autoridad/local).
// Pegá aquí las URLs reales. Las vacías se ignoran automáticamente.
export const PROFILES = {
  // URL del Google Business Profile (ficha en Google Maps).
  GOOGLE_BUSINESS: "https://share.google/5kAdlXEvrlfl0ZhIP",
  INSTAGRAM: "",
  FACEBOOK: "",
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "Armado profesional de muebles a domicilio en Montevideo. Ahorra tiempo y evita errores en tus nuevos muebles. Garantía incluida.",
};

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "Guias para armar tus nuevos muebles. Tips para su cuidado.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION:
    "A collection of my projects with links to repositories and live demos.",
};

// Reseñas reales de clientes en Google Business Profile.
// Se muestran como prueba social (sin marcado de rating: las reseñas en el
// propio sitio son "self-serving" y no califican para estrellas en Google).
export const reviews = [
  { name: "Silvana", text: "Excelente servicio y muy buenos precios. Totalmente recomendable!!" },
  { name: "Felix Machado", text: "Súper barato y excelente el servicio." },
  { name: "Luar P.", text: "Excelente servicio y muy amable, son buenos en el armado." },
];

// Zonas de cobertura, medidas desde la base en Ciudad Vieja. Es la única fuente:
// de acá salen el mapa de /precios/#zonas, las listas de barrios y el cargo de traslado.
// Las claves son los códigos de barrio (CODBA) de la Intendencia de Montevideo,
// los mismos de src/data/barrios-montevideo.json (ver scripts/build-barrios-map.py).
//   zona 1   → traslado incluido
//   zona 2   → traslado con cargo fijo (TRAVEL_FEE_ZONE_2)
//   excluded → no trabajamos ahí (barrios excluidos y zonas rurales del departamento)
export const TRAVEL_FEE_ZONE_2 = 300;

// Calculadora de precio con foto (/cotizar/). Apagada en producción hasta
// probarla: se ve en `npm run dev` y, para publicarla, se carga
// PUBLIC_CALCULADORA=on en Vercel (y se vuelve a desplegar). Con
// PUBLIC_CALCULADORA=off se apaga también en desarrollo.
export const CALCULADORA_ACTIVA =
  import.meta.env.PUBLIC_CALCULADORA === "on" ||
  (import.meta.env.DEV && import.meta.env.PUBLIC_CALCULADORA !== "off");

export type CoverageZone = 1 | 2 | "excluded";

export const coverage: Record<string, { name: string; zone: CoverageZone }> = {
  // Zona 1: traslado incluido (hasta ~10 km por calle desde Ciudad Vieja)
  CJ: { name: "Ciudad Vieja", zone: 1 },
  CE: { name: "Centro", zone: 1 },
  SU: { name: "Barrio Sur", zone: 1 },
  AG: { name: "Aguada", zone: 1 },
  PL: { name: "Palermo", zone: 1 },
  CD: { name: "Cordón", zone: 1 },
  VM: { name: "Villa Muñoz y Retiro", zone: 1 },
  RE: { name: "Reducto", zone: 1 },
  PR: { name: "Parque Rodó", zone: 1 },
  LC: { name: "La Comercial", zone: 1 },
  TC: { name: "Tres Cruces", zone: 1 },
  FI: { name: "La Figurita", zone: 1 },
  JV: { name: "Jacinto Vera", zone: 1 },
  PC: { name: "Punta Carretas", zone: 1 },
  AT: { name: "Atahualpa", zone: 1 },
  PN: { name: "Prado y Nueva Savona", zone: 1 },
  LG: { name: "Larrañaga", zone: 1 },
  PO: { name: "Pocitos", zone: 1 },
  BO: { name: "Brazo Oriental", zone: 1 },
  LB: { name: "La Blanqueada", zone: 1 },
  PB: { name: "Parque Batlle y Villa Dolores", zone: 1 },
  MM: { name: "Mercado Modelo y Bolívar", zone: 1 },
  TO: { name: "Tres Ombúes y Pueblo Victoria", zone: 1 },
  AI: { name: "Aires Puros", zone: 1 },
  PD: { name: "Paso de las Duranas", zone: 1 },
  BE: { name: "Belvedere", zone: 1 },
  CT: { name: "Cerrito", zone: 1 },
  UN: { name: "Unión", zone: 1 },
  CC: { name: "Castro y Pérez Castellanos", zone: 1 },
  BU: { name: "Buceo", zone: 1 },
  VE: { name: "Villa Española", zone: 1 },
  MA: { name: "Malvín", zone: 1 },
  // Zona 2: Montevideo exterior, traslado con cargo fijo
  LP: { name: "La Paloma y Tomkinson", zone: 2 },
  NP: { name: "Nuevo París", zone: 2 },
  LA: { name: "Las Acacias", zone: 2 },
  IT: { name: "Ituzaingó", zone: 2 },
  MN: { name: "Malvín Norte", zone: 2 },
  MO: { name: "Maroñas y Parque Guaraní", zone: 2 },
  CV: { name: "Casavalle", zone: 2 },
  PJ: { name: "Peñarol y Lavalleja", zone: 2 },
  CI: { name: "Conciliación", zone: 2 },
  FL: { name: "Flor de Maroñas", zone: 2 },
  JH: { name: "Jardines del Hipódromo", zone: 2 },
  LS: { name: "Las Canteras", zone: 2 },
  PG: { name: "Punta Gorda", zone: 2 },
  CS: { name: "Colón", zone: 2 },
  CY: { name: "Colón Sureste y Abayubá", zone: 2 },
  PT: { name: "Punta de Rieles y Bella Italia", zone: 2 },
  CN: { name: "Carrasco Norte", zone: 2 },
  CR: { name: "Carrasco", zone: 2 },
  BC: { name: "Bañados de Carrasco", zone: 2 },
  SA: { name: "Sayago", zone: 2 },
  // Sin servicio
  LT: { name: "La Teja", zone: "excluded" },
  CP: { name: "Capurro y Bella Vista", zone: "excluded" },
  CO: { name: "Cerro", zone: "excluded" },
  CA: { name: "Casabó y Pajas Blancas", zone: "excluded" },
  PA: { name: "Paso de la Arena", zone: "excluded" },
  MG: { name: "Manga", zone: "excluded" },
  PI: { name: "Piedras Blancas", zone: "excluded" },
  MT: { name: "Toledo Chico", zone: "excluded" },
  VG: { name: "Villa García", zone: "excluded" },
  LZ: { name: "Lezica y Melilla", zone: "excluded" },
};

// Lista de precios mínimos ("desde"): el precio final depende del modelo. Es la única fuente: de acá salen la tabla de
// /precios/ y la calculadora con foto (/cotizar/), que solo puede elegir estos ítems.
export interface PriceItem {
  id: string;
  label: string;
  price: number;
  unit?: string;
  href?: string;
}

export const priceList: PriceItem[] = [
  { id: "mesa-de-luz", label: "Mesa de luz", price: 450, unit: "c/u", href: "/servicio/armado-juego-camas/" },
  { id: "silla", label: "Sillas de oficina / Silla Comedor Individual", price: 400, unit: "c/u", href: "/servicio/armado-muebles-oficina/" },
  { id: "zapatera", label: "Zapateras", price: 750, href: "/servicio/armado-comodas/" },
  { id: "mesa-central", label: "Mesa Central, Lateral y Consolas", price: 700 },
  { id: "biblioteca-rack", label: "Bibliotecas, Racks y Multiusos", price: 800, href: "/servicio/armado-multiusos-estanteria/" },
  { id: "respaldo-mesas-de-luz", label: "Set Respaldo y Mesas de Luz", price: 1050, href: "/servicio/armado-juego-camas/" },
  { id: "cama-simple", label: "Camas Simples 1 y 2 Plazas", price: 800, href: "/servicio/armado-juego-camas/" },
  { id: "box", label: "Box", price: 700, href: "/servicio/armado-juego-camas/" },
  { id: "desayunador", label: "Desayunadores hasta 4 Sillas", price: 800, href: "/servicio/armado-juego-comedor/" },
  { id: "tandem", label: "Tandem", price: 700, href: "/servicio/armado-juego-camas/" },
  { id: "escritorio", label: "Escritorios Componibles, Operativos y de Hogar", price: 800, href: "/servicio/armado-escritorio-computadora/" },
  { id: "modulo-cocina", label: "Módulos de Cocina o Aéreos", price: 700, unit: "por módulo", href: "/servicio/armado-muebles-cocina/" },
  { id: "cama-marinera", label: "Camas Marineras y Tricamas", price: 1250, href: "/servicio/armado-juego-camas/" },
  { id: "comedor-4", label: "Juego de Comedor 4 sillas", price: 1150, href: "/servicio/armado-juego-comedor/" },
  { id: "comedor-6", label: "Juego de Comedor 6 sillas", price: 1500, href: "/servicio/armado-juego-comedor/" },
  { id: "comedor-8", label: "Juego de Comedor 8 sillas", price: 1850, href: "/servicio/armado-juego-comedor/" },
  { id: "placard-2", label: "Placard 2 puertas con cajones", price: 850, href: "/servicio/armado-placares-ropero/" },
  { id: "placard-4", label: "Placard 4 puertas con cajones", price: 1200, href: "/servicio/armado-placares-ropero/" },
  { id: "placard-6", label: "Placard 6 puertas con cajones", price: 1500, href: "/servicio/armado-placares-ropero/" },
  { id: "placard-8", label: "Placard 8 puertas con cajones", price: 1850, href: "/servicio/armado-placares-ropero/" },
  { id: "placard-2-corredizas", label: "Placard 2 puertas corredizas y cajones", price: 1250, href: "/servicio/armado-placares-ropero/" },
  { id: "placard-3-corredizas-espejo", label: "Placard 3 puertas corredizas con espejo y cajones", price: 2050, href: "/servicio/armado-placares-ropero/" },
  { id: "comoda-hasta-5", label: "Cómodas y Cajoneras (hasta 5 cajones)", price: 750, href: "/servicio/armado-comodas/" },
  { id: "comoda-6-o-mas", label: "Cómodas y Cajoneras (6 o más cajones)", price: 1150, href: "/servicio/armado-comodas/" },
  { id: "escritorio-gerencial", label: "Escritorios Gerenciales y Reunión", price: 1250, href: "/servicio/armado-muebles-oficina/" },
  { id: "cuna", label: "Cunas estándar", price: 800, href: "/servicio/armado-cuna/" },
  { id: "cuna-funcional", label: "Cunas funcionales / convertibles", price: 1400, href: "/servicio/armado-cuna/" },
  { id: "cucheta", label: "Cuchetas", price: 1400, href: "/servicio/armado-juego-camas/" },
  { id: "tricama", label: "Tricamas", price: 1250, href: "/servicio/armado-juego-camas/" },
  { id: "tricama-ropero", label: "Tricamas con ropero", price: 1600, href: "/servicio/armado-juego-camas/" },
  { id: "multicama", label: "Multicamas y Camas Funcionales", price: 1500, href: "/servicio/armado-juego-camas/" },
  { id: "mueble-bano", label: "Muebles de baño (vanitorys, botiquines y muebles con espejo)", price: 700, href: "/servicio/armado-mueble-bano/" },
  { id: "soporte-tv", label: "Instalación de soporte de TV en pared", price: 900, href: "/servicio/instalacion-soporte-tv-pared/" },
  { id: "fijacion-pared", label: "Fijación antivuelco de mueble a la pared", price: 400, unit: "c/u", href: "/servicio/fijacion-muebles-pared/" },
  { id: "repisa", label: "Colocación de repisa o estante en la pared", price: 400, unit: "c/u", href: "/servicio/fijacion-muebles-pared/" },
  { id: "combo-dormitorio", label: "Combo dormitorio: placard 4 puertas + cama + 2 mesas de luz", price: 2600 },
  { id: "combo-living", label: "Combo living: rack + biblioteca + mesa central", price: 2050 },
];

export const formatPrice = (n: number) => `$ ${n.toLocaleString("es-UY")}`;

// Barrios con landing local propia en /armador-de-muebles-en-{slug}/.
// Solo los de mayor demanda/diferenciación, cada uno con contenido único
// (intro + context + highlights + faqs) para evitar thin/doorway pages.
export interface Neighborhood {
  name: string;
  slug: string;
  // Ciudad/departamento si la zona no es Montevideo (default: "Montevideo").
  city?: string;
  // true si el barrio está en la zona 2 (traslado con cargo fijo TRAVEL_FEE_ZONE_2).
  extraTravelCharge?: boolean;
  // Título y descripción propios para buscadores (si faltan, se usa la plantilla).
  seoTitle?: string;
  seoDescription?: string;
  intro: string;
  context: string;
  highlights: string[];
  faqs: { q: string; a: string }[];
  nearby: string[];
}

export const neighborhoods: Neighborhood[] = [
  {
    name: "Pocitos",
    slug: "pocitos",
    intro:
      "Pocitos es uno de los barrios con más mudanzas de Montevideo. Entre las torres sobre la rambla, los monoambientes y los apartamentos que cambian de inquilino seguido, armar muebles nuevos es algo de todas las semanas. Vamos a tu edificio, armamos dentro de tu unidad y te dejamos el ropero, la cama o el escritorio listos para usar.",
    context:
      "La mayoría de los trabajos en Pocitos son en altura: edificios con ascensor, a veces con coordinación de portería para subir las cajas. Estamos acostumbrados a ese ritmo, así que no necesitás bajar nada ni hacer lugar: subimos las piezas, armamos arriba y nos llevamos el cartón. Si recién te mudaste, podemos armar el dormitorio completo —cama, ropero y mesas de luz— en una sola visita.",
    highlights: [
      "Armado dentro de tu apartamento, sin que bajes las cajas",
      "Coordinamos con la portería del edificio cuando hace falta",
      "Roperos y camas armados en el día",
      "Ideal para mudanzas: dejamos el dormitorio listo en una visita",
    ],
    faqs: [
      {
        q: "¿Coordinan con la portería del edificio en Pocitos?",
        a: "Sí. Si tu edificio pide aviso previo o usar el ascensor de servicio, lo coordinamos al agendar para entrar sin trabas.",
      },
      {
        q: "¿Arman el mismo día que recibo el mueble?",
        a: "En la mayoría de los casos sí. Mandanos la foto y la fecha de entrega por WhatsApp y buscamos el día más cercano que te quede cómodo.",
      },
    ],
    nearby: ["punta-carretas", "cordon", "buceo"],
  },
  {
    name: "Punta Carretas",
    slug: "punta-carretas",
    intro:
      "Punta Carretas combina torres modernas cerca de la rambla y del shopping con apartamentos premium recién estrenados. Armamos roperos, camas, racks de TV, escritorios y muebles de living a domicilio, coordinando con el edificio cuando hace falta.",
    context:
      "En la zona vemos mucho apartamento a estrenar y reformas, donde llega todo el mobiliario junto. Por eso solemos hacer amueblados completos: dormitorio, living con rack y TV, y un rincón de home-office en una misma visita. Trabajamos prolijo, nivelamos cada pieza y dejamos los cables del living ordenados.",
    highlights: [
      "Amueblado completo de un apartamento en una sola visita",
      "Armado de racks y montaje de TV en el living",
      "Escritorios y rincones de home-office",
      "Trabajo prolijo en torres y apartamentos premium",
    ],
    faqs: [
      {
        q: "¿Pueden amueblar un apartamento completo en Punta Carretas?",
        a: "Sí. Si estrenás o reformaste, coordinamos una visita para armar dormitorio, living y escritorio de una vez. Pasanos la lista de muebles y te damos precio y tiempo estimado.",
      },
      {
        q: "¿Montan también la TV en la pared del living?",
        a: "Sí, instalamos el soporte de la TV en la pared además de armar el rack. Mirá el servicio de instalación de soporte de TV para más detalle.",
      },
    ],
    nearby: ["pocitos", "cordon", "centro"],
  },
  {
    name: "Cordón",
    slug: "cordon",
    intro:
      "El Cordón, entre el Centro y Tres Cruces, es un barrio universitario lleno de apartamentos en alquiler. Estrenar muebles al mudarse es lo más común, y nosotros vamos y los armamos el mismo día que los recibís, con horarios que se adaptan a tu cursada o tu trabajo.",
    context:
      "Acá la mayoría son monoambientes y apartamentos de uno o dos dormitorios donde se aprovecha cada metro. Armamos camas, escritorios, estanterías y roperos pensados para espacios chicos, y damos prioridad a los muebles que necesitás usar primero: la cama y el ropero el mismo día de la mudanza.",
    highlights: [
      "Armado el mismo día de la mudanza",
      "Cama, ropero y escritorio en una visita",
      "Soluciones para monoambientes y espacios chicos",
      "Horarios flexibles, también después de hora y sábados",
    ],
    faqs: [
      {
        q: "¿Arman muebles de un alquiler recién mudado en el Cordón?",
        a: "Sí, es lo que más hacemos en la zona. Coordinamos para el día de la mudanza y dejamos cama, ropero y escritorio listos para que puedas instalarte enseguida.",
      },
      {
        q: "¿Tienen horarios fuera del horario laboral?",
        a: "Atendemos de lunes a sábado y coordinamos horarios que te queden cómodos si estudiás o trabajás de día.",
      },
    ],
    nearby: ["centro", "pocitos", "punta-carretas"],
  },
  {
    name: "Centro",
    slug: "centro",
    intro:
      "El Centro de Montevideo concentra edificios y apartamentos con mucho recambio de inquilinos, así que armar muebles nuevos es algo frecuente. Vamos a tu edificio sobre 18 de Julio y alrededores y armamos lo que necesites sin que pierdas tiempo.",
    context:
      "Muchos edificios del Centro son antiguos, con ascensores chicos y pasillos angostos. Tenemos experiencia subiendo y armando muebles grandes pieza por pieza dentro del apartamento, así que un ropero o un placard que no entra armado en el ascensor lo montamos arriba sin problema.",
    highlights: [
      "Experiencia en edificios antiguos y ascensores chicos",
      "Armamos muebles grandes pieza por pieza dentro de la unidad",
      "Cobertura en microcentro y todo el eje de 18 de Julio",
      "Atención de lunes a sábado",
    ],
    faqs: [
      {
        q: "¿Suben muebles grandes por ascensores chicos en el Centro?",
        a: "Sí. Cuando el mueble no entra armado, subimos las piezas y lo armamos dentro del apartamento. Es habitual en los edificios antiguos de la zona.",
      },
      {
        q: "¿Atienden en el microcentro y sobre 18 de Julio?",
        a: "Sí, cubrimos todo el Centro y el eje de 18 de Julio. El traslado está incluido en el precio.",
      },
    ],
    nearby: ["cordon", "pocitos", "punta-carretas"],
  },
  {
    name: "Carrasco",
    slug: "carrasco",
    extraTravelCharge: true,
    intro:
      "En Carrasco trabajamos sobre todo con casas amplias y muebles grandes: placares de varias puertas, comedores completos, bibliotecas y muebles de jardín. Llegamos con todas las herramientas y dejamos cada pieza nivelada y firme.",
    context:
      "Al ser una zona de casas, los trabajos suelen ser de mayor porte que en un apartamento: placares de 6 u 8 puertas, comedores de 6 a 8 sillas, bibliotecas de living y muebles de exterior. Por eso coordinamos el tiempo de trabajo por adelantado, así sabés con precisión cuánto va a demorar y organizás tu día.",
    highlights: [
      "Placares de 6 y 8 puertas",
      "Comedores de 6 a 8 sillas y bibliotecas de living",
      "Muebles de jardín y exterior",
      "Tiempo de trabajo coordinado por adelantado",
    ],
    faqs: [
      {
        q: "¿Arman placares de muchas puertas y comedores grandes en Carrasco?",
        a: "Sí, es lo más frecuente en la zona. Para placares de 6 u 8 puertas y comedores de 8 sillas te pasamos precio y tiempo estimado antes de empezar.",
      },
      {
        q: "¿Llegan a Carrasco y Carrasco Norte?",
        a: "Sí. Carrasco y Carrasco Norte están en nuestra zona 2: el traslado tiene un costo fijo de $300 por visita, sin importar cuántos muebles armemos. Confirmanos la dirección al pedir el presupuesto.",
      },
    ],
    nearby: ["buceo", "pocitos"],
  },
  {
    name: "Buceo",
    slug: "buceo",
    intro:
      "El Buceo creció con las torres nuevas cerca del World Trade Center y del puerto. Armamos muebles tanto en apartamentos a estrenar como en oficinas de la zona: escritorios, estanterías, racks, placares y mobiliario de home-office.",
    context:
      "Es un barrio con mucha actividad de oficinas y home-office además de vivienda. Armamos escritorios operativos, estanterías y muebles de oficina con la misma rapidez que en el hogar, y coordinamos con los edificios corporativos cuando hace falta acceso o aviso previo.",
    highlights: [
      "Muebles de oficina y home-office: escritorios operativos y estanterías",
      "Apartamentos a estrenar en las torres del WTC",
      "Racks de TV y placares para vivienda",
      "Coordinación con edificios corporativos",
    ],
    faqs: [
      {
        q: "¿Arman muebles de oficina en el Buceo?",
        a: "Sí. Montamos escritorios operativos, estaciones de trabajo y estanterías, tanto para oficinas como para home-office. Pedinos presupuesto con la cantidad de puestos.",
      },
      {
        q: "¿Trabajan en las torres nuevas cerca del World Trade Center?",
        a: "Sí, atendemos los apartamentos a estrenar de la zona y coordinamos con la administración del edificio el acceso si es necesario.",
      },
    ],
    nearby: ["pocitos", "carrasco", "punta-carretas"],
  },
];


// Preguntas frecuentes de la home. Es la única fuente: de acá salen el acordeón
// visible y el schema FAQPage, así que nunca se desalinean.
// `a` admite HTML (enlaces internos); el schema lo recibe sin etiquetas.
export const homeFaqs: { q: string; a: string }[] = [
  {
    q: "¿Cuánto cuesta armar un mueble?",
    a: 'Desde $400 (una silla). Como referencia, los precios mínimos son: una mesa de luz $450, una cama $800, un rack de TV $800 y un placard de 4 puertas $1.200. El precio final depende del modelo: mirá la <a href="/precios/">tabla completa de precios</a> o mandanos una foto y te confirmamos el precio exacto gratis.',
  },
  {
    q: "¿Pueden venir el mismo día?",
    a: "Sí, según disponibilidad vamos el mismo día y sin recargo por urgencia. Escribinos temprano por WhatsApp y coordinamos.",
  },
  {
    q: "¿Qué muebles arman?",
    a: 'Roperos y placares, camas y cuchetas, cunas, cómodas, escritorios, comedores, racks, estanterías y muebles de cocina, baño y oficina, de cualquier marca. También <a href="/servicio/instalacion-soporte-tv-pared/">instalamos soportes de TV</a>, <a href="/servicio/fijacion-muebles-pared/">fijamos muebles a la pared</a> y hacemos <a href="/servicio/desarme-armado-muebles-mudanza/">desarme y armado para mudanzas</a>.',
  },
  {
    q: "¿Cuánto tardan en armar un mueble?",
    a: "Un mueble sencillo lleva entre 30 minutos y 1 hora. Los más grandes, como un placard de varias puertas, pueden llevar varias horas. Te damos el tiempo estimado junto con el precio.",
  },
  {
    q: "¿Tengo que tener herramientas?",
    a: "No. Llegamos con todas las herramientas y, al terminar, dejamos el lugar limpio y ordenado.",
  },
  {
    q: "¿Qué pasa si falta una pieza o el mueble viene fallado?",
    a: "Te avisamos en el momento, antes de seguir, para que puedas reclamarle al vendedor. Cuando llega la pieza, volvemos a terminar el armado.",
  },
  {
    q: "¿Tienen garantía?",
    a: "Sí, 30 días. Si algo del armado no queda bien, volvemos y lo arreglamos sin costo.",
  },
  {
    q: "¿Cómo se paga?",
    a: "En efectivo o por Prex, al final: recién cuando el mueble está armado y lo revisaste.",
  },
  {
    q: "¿A qué barrios van?",
    a: 'A la mayoría de los barrios de Montevideo. En la zona 1 el traslado está incluido: <a href="/armador-de-muebles-en-centro/">Centro</a>, <a href="/armador-de-muebles-en-cordon/">Cordón</a>, <a href="/armador-de-muebles-en-pocitos/">Pocitos</a>, <a href="/armador-de-muebles-en-punta-carretas/">Punta Carretas</a>, <a href="/armador-de-muebles-en-buceo/">Buceo</a>, Malvín y más. En la zona 2, como <a href="/armador-de-muebles-en-carrasco/">Carrasco</a>, Punta Gorda o Colón, el traslado cuesta $300. Mirá el <a href="/precios/#zonas">mapa de zonas</a>.',
  },
];
