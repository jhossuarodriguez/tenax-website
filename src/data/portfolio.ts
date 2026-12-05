import type { PortfolioCategory, PortfolioCategoryId, PortfolioProject, ProjectSpec } from '@/types';
import { obraPhotos, obraThumb, type ObraPhotoId } from '@/data/obras';
import { getService } from '@/data/services';

/** Categorías del portafolio, en el orden del menú de Proyectos definido por Tenax. */
const categorySeeds: Record<PortfolioCategoryId, { title: string; seoTitle: string; intro: string }> = {
  industrial: {
    title: 'Industrial',
    seoTitle: 'Proyectos industriales en RD',
    intro: 'Naves, cimentaciones, movimientos de tierras y obras civiles para plantas y espacios de producción.',
  },
  comercial: {
    title: 'Comercial',
    seoTitle: 'Proyectos comerciales en RD',
    intro: 'Naves y edificaciones para el comercio, con estructuras metálicas, reforzamientos y obras de hormigón.',
  },
  energia: {
    title: 'Energía',
    seoTitle: 'Obras para parques fotovoltaicos en RD',
    intro: 'Movimiento de tierras, caminos, drenaje, obras civiles y vallado para parques fotovoltaicos.',
  },
  'institucional-educativo': {
    title: 'Institucional y Educativo',
    seoTitle: 'Proyectos institucionales y educativos',
    intro: 'Cubiertas y estructuras metálicas para escuelas y espacios comunitarios.',
  },
  residencial: {
    title: 'Residencial',
    seoTitle: 'Proyectos residenciales en RD',
    intro: 'Preparación del terreno e infraestructura para nuevos desarrollos residenciales.',
  },
  agroindustrial: {
    title: 'Agroindustrial',
    seoTitle: 'Proyectos agroindustriales en RD',
    intro: 'Naves e infraestructura para el acopio, la operación y la exportación de productos agrícolas.',
  },
  'logistica-almacenamiento': {
    title: 'Logística y Almacenamiento',
    seoTitle: 'Proyectos de logística y almacenamiento',
    intro: 'Naves de almacenaje, pavimentos, control de acceso y oficinas para puertos y centros logísticos.',
  },
  puentes: {
    title: 'Infraestructura vial y puentes',
    seoTitle: 'Puentes y obras viales en RD',
    intro: 'Puentes alcantarillados y obras de drenaje para el paso vehicular sobre cauces.',
  },
};

export const categories: PortfolioCategory[] = (Object.keys(categorySeeds) as PortfolioCategoryId[]).map((id) => ({
  id,
  ...categorySeeds[id],
  href: `/proyectos/${id}/`,
}));

interface ProjectSeed {
  slug: string;
  category: PortfolioCategoryId;
  /** Slug del servicio: es el "tipo de obra" de la ficha. */
  servicio: string;
  /** Título de la pestaña, sin la marca: corto y con lugar, para no competir con la página del servicio. */
  seoTitle: string;
  /** Sin título ni ubicación se usan los de la portada en obras.ts. */
  title?: string;
  location?: string;
  lead?: string;
  body: string[];
  closing?: string[];
  specs?: ProjectSpec[];
  /** La primera es la portada y la segunda va a todo el ancho de la ficha. */
  fotos: [ObraPhotoId, ...ObraPhotoId[]];
  /** La segunda foto va entera bajo los párrafos, sin el recorte panorámico (fotos verticales). */
  featureInline?: boolean;
}

/**
 * Proyectos del portafolio. Los del documento de contenido de Tenax llevan su título; el resto son las obras
 * de "FOTOS TENAX". Sin nombres de clientes ni contratistas.
 */
const seeds: ProjectSeed[] = [
  // Residencial
  {
    slug: 'silver-beach',
    seoTitle: 'Movimiento de tierras Silver Beach, Las Terrenas',
    category: 'residencial',
    servicio: 'movimiento-tierra',
    title: 'Silver Beach',
    location: 'Las Terrenas, Samaná',
    lead: 'Movimiento de tierras para la conformación de plataformas base para edificaciones.',
    body: [
      'Tenax Construction ejecutó los trabajos de movimiento de tierras para el desarrollo residencial Silver Beach, ubicado en Las Terrenas, Samaná, con una superficie de terminación de 49,642.71 m².',
      'El alcance comprendió la limpieza y desbroce del terreno, excavación y retiro de material inservible, excavación en roca, así como la colocación, nivelación, humectación y compactación de 73,838 m³ de relleno.',
      'Los trabajos incluyeron escarificación de superficies, conformación y perfilado de taludes, apoyados por labores de topografía, nivelación y control de obra.',
    ],
    closing: [
      'Silver Beach representa una muestra de la capacidad técnica y operativa de Tenax Construction para ejecutar movimientos de tierras de gran escala, preparando las condiciones necesarias para el desarrollo de nuevas edificaciones.',
    ],
    specs: [
      { label: 'Área de intervención', value: '49,642.71 m²' },
      { label: 'Relleno compactado', value: '73,838 m³' },
      { label: 'Estatus', value: 'Ejecutado' },
    ],
    fotos: ['movimiento-tierra-samana-1', 'movimiento-tierra-samana-4', 'movimiento-tierra-samana-2', 'movimiento-tierra-samana-3'],
  },

  // Energía
  {
    slug: 'parque-fotovoltaico-mata-de-palma',
    seoTitle: 'Drenaje del parque fotovoltaico Mata de Palma',
    category: 'energia',
    servicio: 'cunetas',
    title: 'Obras de arte y drenaje en el parque fotovoltaico Mata de Palma',
    location: 'Mata de Palma',
    body: ['Obras de arte y drenaje en el parque fotovoltaico Mata de Palma, a lo largo de los caminos internos entre las filas de paneles solares.'],
    fotos: ['parque-fotovoltaico-mata-de-palma'],
  },
  {
    slug: 'parque-fotovoltaico-calabaza',
    seoTitle: 'Caminos del parque fotovoltaico Calabaza',
    category: 'energia',
    servicio: 'movimiento-tierra',
    title: 'Obras viales: caminos de tierra en el parque fotovoltaico Calabaza, fase I',
    body: ['Construcción de los caminos de tierra de la fase I del parque fotovoltaico Calabaza.'],
    fotos: ['parque-fotovoltaico-calabaza'],
  },
  {
    slug: 'parque-fotovoltaico-sabana-de-la-mar',
    seoTitle: 'Obras para parque fotovoltaico en Sabana de la Mar',
    category: 'energia',
    servicio: 'vallado-perimetral',
    title: 'Canalización eléctrica, obras civiles y vallado metálico para el parque fotovoltaico de una planta agroindustrial',
    location: 'Sabana de la Mar',
    body: ['Canalización eléctrica, obras civiles y vallado metálico para el parque fotovoltaico de una planta agroindustrial en Sabana de la Mar.'],
    fotos: ['parque-fotovoltaico-sabana-de-la-mar'],
  },
  {
    slug: 'parque-fotovoltaico-san-pedro-de-macoris',
    seoTitle: 'Parque fotovoltaico en San Pedro de Macorís',
    category: 'energia',
    servicio: 'movimiento-tierra',
    title: 'Movimiento de tierras y obras civiles para parque fotovoltaico, con vallado metálico y bases para paneles solares',
    location: 'San Pedro de Macorís',
    body: ['Movimiento de tierras y obras civiles para un parque fotovoltaico en San Pedro de Macorís, incluyendo el vallado metálico y las bases para los paneles solares.'],
    fotos: ['parque-fotovoltaico-san-pedro'],
  },

  // Comercial
  {
    // Canva, pág. 30: textos y datos leídos de la miniatura del diseño.
    slug: 'armadura-edificio-corporativo-punta-cana',
    seoTitle: 'Armadura de edificio corporativo en Punta Cana',
    category: 'comercial',
    servicio: 'hormigon-armado',
    title: 'Armadura estructural de edificio corporativo y comercial',
    location: 'Punta Cana, La Altagracia',
    lead: 'Habilitación y montaje de acero de refuerzo para estructuras de hormigón armado.',
    body: [
      'El proyecto comprende trabajos de armado y colocación de acero de refuerzo para vigas y losas estructurales de un edificio corporativo y comercial ubicado en Punta Cana.',
      'El alcance contempla la disposición de barras longitudinales y transversales, conformación y colocación de estribos, amarre de armaduras y colocación de separadores para el recubrimiento del acero.',
      'Los trabajos incluyen la integración de las armaduras de vigas y losas con los elementos verticales de la edificación, así como la coordinación con los sistemas de encofrado y las instalaciones embebidas, previo al vaciado del hormigón.',
    ],
    closing: [
      'La intervención refleja la capacidad técnica y operativa de Tenax Construction para ejecutar trabajos especializados de armado estructural, integrando elementos de refuerzo de distinta configuración en edificaciones de uso corporativo y comercial.',
    ],
    specs: [
      { label: 'Intervención', value: 'Vigas y losas estructurales' },
      { label: 'Sistema constructivo', value: 'Hormigón armado' },
      { label: 'Año', value: '2026' },
    ],
    fotos: ['comercial_armadura_en_losa_para_edificio_corporativo_en_punta_cana_3', 'comercial_armadura_en_losa_para_edificio_corporativo_en_punta_cana', 'comercial_armadura_en_losa_para_edificio_corporativo_en_punta_cana_2', 'comercial_armadura_en_losa_para_edificio_corporativo_en_punta_cana_4'],
  },
  {
    // Texto de la ficha técnica de Tenax; la portada se mantiene.
    slug: 'nave-comercial-ceramitejas-villa-mella',
    seoTitle: 'Nave comercial Ceramitejas II, Villa Mella',
    category: 'comercial',
    servicio: 'naves-industriales',
    title: 'Nave industrial para uso comercial Ceramitejas II',
    location: 'Villa Mella',
    lead: 'Fabricación y montaje de estructura de acero para nave de uso industrial.',
    body: [
      'El proyecto comprende la fabricación e instalación de una estructura metálica industrial, conformada por columnas de perfiles W18×50 y vigas de perfiles W10×12, W21×55 y W21×44.',
      'El sistema estructural incorpora placas base, pernos de anclaje, placas de conexión, casquillos y uniones empernadas, complementados con perfiles tubulares HSS, tornapuntas y tensores.',
      'La estructura secundaria está conformada por correas tipo Z de 8 pulgadas, calibre 14, destinadas al soporte de la cubierta de aluzinc natural calibre 26.',
      'La intervención incluye la instalación de cumbreras, cubrefaltas, canaletas y bajantes para la evacuación de aguas pluviales, integrando los componentes estructurales y de cubierta de la nave industrial.',
    ],
    closing: [
      'La configuración estructural de la nave combina perfiles laminados de sección W con elementos tubulares HSS y sistemas de arriostramiento. Las correas tipo Z conforman la estructura secundaria de cubierta y transmiten sus cargas hacia las vigas principales, mientras que las placas base y los pernos de anclaje vinculan las columnas metálicas con la infraestructura de soporte.',
    ],
    specs: [
      { label: 'Sistema estructural', value: 'Perfiles de acero estructural' },
      { label: 'Columnas', value: 'W18×50' },
      { label: 'Vigas estructurales', value: 'W10×12, W21×55 y W21×44' },
      { label: 'Perfiles complementarios', value: 'HSS 4" × ¼"' },
      { label: 'Estructura secundaria', value: 'Correas tipo Z de 8", calibre 14' },
      { label: 'Sistema de conexión', value: 'Placas metálicas y uniones empernadas' },
      { label: 'Pernos de anclaje', value: '¾" y 1¼"' },
      { label: 'Cubierta', value: 'Aluzinc natural, calibre 26' },
      { label: 'Drenaje pluvial', value: 'Canaletas y bajantes' },
    ],
    fotos: ['nave-ceramitejas-villa-mella', 'nave_ceramitejas_villa_mella_2'],
  },
  {
    slug: 'nave-comercial-supermercado-villa-mella',
    seoTitle: 'Nave para supermercado en Villa Mella',
    category: 'comercial',
    servicio: 'naves-industriales',
    title: 'Nave industrial para uso comercial: Supermercado Cariñoso Villa Mella 2',
    location: 'Villa Mella',
    body: ['Nave industrial para uso comercial destinada a supermercado en Villa Mella.'],
    fotos: ['supermercado-villa-mella'],
  },
  {
    // Canva, pág. 31: texto de la captura de Tenax; el cierre se leyó de la miniatura del diseño.
    slug: 'escalera-emergencia',
    seoTitle: 'Escalera de emergencia, Av. Abraham Lincoln',
    category: 'comercial',
    servicio: 'estructura-metalica',
    title: 'Escalera de emergencia y reforzamiento estructural de torre corporativa',
    location: 'Av. Abraham Lincoln, Santo Domingo',
    lead: 'Construcción de escalera metálica de emergencia y pórtico de reforzamiento estructural en torre corporativa.',
    body: [
      'El proyecto comprende la incorporación de una escalera metálica de emergencia y un pórtico de refuerzo estructural en una torre corporativa ubicada en la avenida Abraham Lincoln, Santo Domingo.',
      'El alcance contempla demoliciones localizadas, excavación en roca y construcción de cimentaciones de hormigón armado mediante zapatas, vigas de atado y pedestales para el soporte de las nuevas estructuras metálicas.',
      'La intervención incluye la fabricación y montaje de perfiles de acero estructural, placas de conexión, pernos de anclaje y conectores de cortante, así como peldaños de chapa corrugada, descansos, cerramientos laterales galvanizados y barandas de seguridad.',
      'Los elementos metálicos contemplan un tratamiento de protección anticorrosiva y terminación en esmalte.',
    ],
    closing: [
      'Este proyecto representa la integración de soluciones de reforzamiento estructural y construcción metálica aplicadas a edificaciones existentes, orientadas a mejorar sus condiciones de seguridad, funcionalidad y evacuación.',
    ],
    specs: [
      { label: 'Sistema constructivo', value: 'Acero estructural y hormigón armado' },
      { label: 'Elementos metálicos', value: '36.50 toneladas' },
      { label: 'Volumen de hormigón', value: '49.56 m³' },
      { label: 'Peldaños metálicos', value: '162 unidades' },
      { label: 'Cierre lateral', value: '143.90 m²' },
      { label: 'Barandas', value: '107.55 m lineales' },
    ],
    // La foto grande es vertical: va entera bajo los párrafos y no recortada a todo el ancho.
    featureInline: true,
    fotos: [
      'escalera-emergencia-1',
      'escalera_metalica_emergencia_av_abraham_lincoln_3',
      'escalera_metalica_emergencia_av_abraham_lincoln_1',
      'escalera-emergencia-2',
      'escalera_metalica_emergencia_av_abraham_lincoln_4',
    ],
  },
  {
    slug: 'showroom',
    seoTitle: 'Marquesina metálica para showroom',
    title: 'Marquesina metálica para showroom de vehículos',
    category: 'comercial',
    servicio: 'estructura-metalica',
    body: ['Marquesina de estructura metálica reticulada para exhibir y proteger los vehículos en la entrada de un showroom.'],
    fotos: ['showroom-1'],
  },
  {
    // Canva, pág. 32: texto de la captura de Tenax.
    slug: 'retrofit',
    seoTitle: 'Retrofit de torre corporativa en Santo Domingo',
    category: 'comercial',
    servicio: 'retrofit',
    title: 'Reforzamiento estructural (Retrofit) de torre corporativa',
    location: 'Av. Abraham Lincoln, Santo Domingo',
    lead: 'Reforzamiento estructural mediante empresillado metálico en los niveles 1 y 2 de una torre corporativa de 12 pisos.',
    body: [
      'Tenax Construction ejecutó trabajos de reforzamiento estructural en los dos primeros niveles de una torre corporativa de 12 pisos, ubicada en la avenida Abraham Lincoln, Santo Domingo.',
      'La intervención comprende el reforzamiento de columnas existentes de hormigón armado mediante empresillado metálico, conformado por perfiles angulares longitudinales y platabandas transversales de acero, orientado a incrementar su capacidad resistente y confinamiento.',
      'El proceso constructivo incluyó la preparación de superficies, retiro de recubrimientos, colocación de refuerzos metálicos y restitución de acabados.',
      'En el segundo nivel, la intervención se complementó con el reforzamiento de muros estructurales mediante elementos de acero, sistemas de anclaje, resina epóxica y mortero grout.',
    ],
    closing: [
      'El reforzamiento se concentra en los dos primeros niveles de la torre, donde los elementos verticales soportan las cargas gravitacionales acumuladas de los niveles superiores. La incorporación del empresillado metálico en columnas y de refuerzos anclados en muros busca mejorar la capacidad resistente y el confinamiento de los elementos intervenidos, manteniendo su integración con el sistema estructural existente.',
    ],
    specs: [
      { label: 'Niveles de la edificación', value: '12 niveles' },
      { label: 'Niveles intervenidos', value: 'Primer y segundo nivel' },
      { label: 'Elementos intervenidos', value: 'Columnas y muros estructurales' },
      { label: 'Estructura existente', value: 'Hormigón armado' },
      { label: 'Sistema de refuerzo', value: 'Empresillado metálico' },
      { label: 'Materiales', value: 'Perfiles angulares, platabandas de acero, anclajes, resina epóxica y mortero grout' },
      { label: 'Estatus', value: 'Ejecutado' },
    ],
    // Portada: retiro de recubrimientos; la foto grande (vertical) va entera bajo los párrafos.
    fotos: ['retrofit_5', 'retrofit-2', 'retrofit_anclajes', 'retrofit-1', 'retrofit-3', 'retrofit-4'],
    featureInline: true,
  },
  {
    slug: 'envarillado-losa',
    seoTitle: 'Envarillado y vaciado de losa, Santo Domingo',
    category: 'comercial',
    servicio: 'hormigon-armado',
    body: ['Encofrado de madera, armado del acero de refuerzo y vaciado de la losa de una caja de ascensor en la azotea de un edificio.'],
    fotos: ['envarillado-losa-1', 'envarillado-losa-2'],
  },
  {
    slug: 'base-pavimento-hormigon',
    seoTitle: 'Base para pavimento de hormigón',
    category: 'comercial',
    servicio: 'pavimentos',
    title: 'Preparación de base para pavimento de hormigón',
    body: ['Preparación de la base con excavadora y camiones para un pavimento de hormigón.'],
    fotos: ['pavimento-rannik'],
  },
  {
    slug: 'garita-seguridad',
    seoTitle: 'Garita de vigilancia para parqueo',
    title: 'Garita de vigilancia en el acceso a un parqueo',
    category: 'comercial',
    servicio: 'control-acceso',
    body: ['Garita de vigilancia con ventanales en la entrada de un parqueo, con baranda metálica en el acceso peatonal.'],
    fotos: ['garita-seguridad-1', 'garita-seguridad-2'],
  },

  // Logística y almacenamiento
  {
    slug: 'container-yard-haina',
    seoTitle: 'Container yard de 10,000 m² en Haina',
    category: 'logistica-almacenamiento',
    servicio: 'pavimentos',
    title: 'Container yard: pavimento de 10,000 m²',
    location: 'Haina',
    body: ['Vaciado de pavimento rígido de hormigón en fajas, con acabado estriado antideslizante, para un patio de contenedores de tránsito pesado.'],
    specs: [{ label: 'Área de pavimento', value: '10,000 m²' }],
    fotos: ['container-yard-haina', 'pavimento-1', 'pavimento-2', 'pavimento-3', 'pavimento-4'],
  },
  {
    slug: 'garita-control-acceso-caucedo',
    seoTitle: 'Garita metálica de control de acceso, Caucedo',
    category: 'logistica-almacenamiento',
    servicio: 'control-acceso',
    title: 'Estructura metálica para garita de control de acceso y seguridad en instalaciones de importación y exportación',
    location: 'Caucedo',
    body: ['Marquesina metálica sobre los carriles de entrada, con dos casetas de vigilancia en islas de hormigón.'],
    fotos: ['control-acceso-1'],
  },
  {
    slug: 'contenedor-oficina-caucedo',
    seoTitle: 'Izaje de contenedor oficina en Caucedo',
    category: 'logistica-almacenamiento',
    servicio: 'estructura-metalica',
    title: 'Izaje y colocación de contenedor acondicionado como oficina',
    location: 'Caucedo',
    body: ['Izaje con grúa y colocación de un contenedor acondicionado como oficina, con plataforma, escalera y barandas metálicas.'],
    fotos: ['oficina-contenedor-1', 'izaje-contenedor-1', 'oficina-contenedor-2'],
  },
  {
    slug: 'bodega-importacion-temporal-caucedo',
    seoTitle: 'Nave de importación temporal en Caucedo',
    category: 'logistica-almacenamiento',
    servicio: 'naves-industriales',
    title: 'Nave industrial para bodega de importación temporal',
    location: 'Caucedo',
    body: ['Nave de almacenaje con fachada de lámina metálica y patio de maniobras de hormigón para mercancía de importación temporal.'],
    fotos: ['nave-bodega-temporal-1', 'nave-bodega-importacion-2'],
  },
  {
    slug: 'bodega-almacenamiento-temporal-caucedo',
    seoTitle: 'Nave de almacenamiento temporal en Caucedo',
    category: 'logistica-almacenamiento',
    servicio: 'naves-industriales',
    title: 'Nave industrial para bodega de almacenamiento temporal',
    location: 'Caucedo',
    body: ['Naves y cobertizos de estructura metálica para el almacenaje temporal de mercancía y chasis de contenedores.'],
    fotos: ['nave-bodega-temporal-2', 'nave-bodega-temporal-3'],
  },
  {
    slug: 'adoquines-parqueo-haina',
    seoTitle: 'Adoquines en parqueo portuario de Haina',
    category: 'logistica-almacenamiento',
    servicio: 'pavimentos',
    title: 'Pavimentación con adoquines en parqueo de oficinas portuarias',
    location: 'Haina',
    body: ['Parqueo de adoquines de hormigón intertrabados, asentados sobre cama de arena, junto a un patio de contenedores.'],
    fotos: ['adoquines-parqueo-1', 'adoquines-parqueo-2'],
  },
  {
    slug: 'porton-acceso',
    seoTitle: 'Portón de acceso metálico, Navieras Haina',
    title: 'Portón y verja metálica de acceso',
    category: 'logistica-almacenamiento',
    servicio: 'control-acceso',
    body: ['Portón y verja metálica de barrotes en el acceso de un edificio de oficinas.'],
    fotos: ['porton-acceso-1'],
  },

  // Industrial
  {
    slug: 'nave-industrial',
    seoTitle: 'Naves industriales de acero llave en mano',
    category: 'industrial',
    servicio: 'naves-industriales',
    body: [
      'Naves con pórticos de acero, cerramientos de paneles prefabricados de hormigón o bloques, cubierta de lámina metálica y piso de hormigón, desde la estructura hasta el interior terminado.',
    ],
    fotos: ['nave-industrial-6', 'nave-industrial-1', 'nave-industrial-4', 'nave-industrial-5', 'nave-industrial-7', 'nave-industrial-3'],
  },
  {
    // Canva, pág. 28: texto de la captura de Tenax; las fotos se mantienen.
    slug: 'nave-fabrica-plasticos',
    seoTitle: 'Nave metálica de dos niveles, Santo Domingo Oeste',
    category: 'industrial',
    servicio: 'naves-industriales',
    title: 'Nave metálica industrial de dos niveles',
    lead: 'Construcción de nave metálica de dos niveles destinada al alojamiento de maquinaria industrial.',
    body: [
      'El proyecto comprende la construcción de una edificación industrial de dos niveles, con una altura estructural de 10 metros, distribuida en 6 metros para el primer nivel y 4 metros para el segundo.',
      'La estructura principal está conformada por ocho columnas de perfiles W12×65 en el primer nivel y W12×26 en el segundo, integradas mediante vigas transversales W18×50 y W12×26, vigas longitudinales W12×26 y viguetas de piso W10×22.',
      'El sistema de entrepiso incorpora una superficie de Metaldeck de 113.40 m², malla de refuerzo y losa de hormigón de 15 cm de espesor.',
      'La infraestructura contempla cimentaciones mediante zapatas y pedestales de hormigón, placas base, pernos de anclaje y mortero de nivelación bajo columnas metálicas.',
      'La envolvente de la edificación se completa mediante cubierta y cerramientos de aluzinc, correas metálicas, puertas galvanizadas y un sistema de evacuación de aguas pluviales mediante canaletas y bajantes.',
    ],
    closing: [
      'La configuración estructural responde a la necesidad de disponer de dos niveles funcionales para maquinaria industrial. La utilización de perfiles W12×65 y W18×50 en el primer nivel permite conformar la estructura de soporte del entrepiso, mientras que el sistema de viguetas W10×22 y losa sobre Metaldeck distribuye las cargas hacia las vigas principales, columnas y cimentaciones.',
    ],
    specs: [
      { label: 'Uso de la edificación', value: 'Alojamiento de maquinaria industrial' },
      { label: 'Número de niveles', value: '2 niveles' },
      { label: 'Altura estructural', value: '10 metros (6 m + 4 m)' },
      { label: 'Sistema estructural', value: 'Perfiles laminados de acero tipo W' },
      { label: 'Cimentación', value: 'Zapatas y pedestales de hormigón' },
      { label: 'Área de entrepiso', value: '113.40 m²' },
      { label: 'Sistema de entrepiso', value: 'Metaldeck y losa de hormigón de 15 cm' },
      { label: 'Cubierta', value: 'Aluzinc sobre correas metálicas de 8"' },
      { label: 'Cerramiento', value: 'Aluzinc natural calibre 26' },
    ],
    fotos: ['nave-fabrica-plasticos-2', 'nave-fabrica-plasticos-1'],
  },
  {
    slug: 'movimiento-tierra',
    seoTitle: 'Excavación y relleno de explanadas',
    title: 'Excavación, transporte y relleno de explanadas',
    category: 'industrial',
    servicio: 'movimiento-tierra',
    body: ['Excavación, carga y transporte de material con excavadoras y camiones volteo, y relleno de explanadas para nuevas obras.'],
    fotos: ['movimiento-tierra-3', 'movimiento-tierra-1', 'movimiento-tierra-2', 'movimiento-tierra-4'],
  },
  {
    slug: 'movimiento-tierra-pavimento',
    seoTitle: 'Subrasante para pavimento de hormigón',
    title: 'Preparación de subrasante para pavimento de hormigón',
    category: 'industrial',
    servicio: 'movimiento-tierra',
    body: ['Retiro del material inadecuado y preparación de la subrasante para un pavimento de hormigón.'],
    fotos: ['movimiento-tierra-pavimento-1'],
  },
  {
    // Canva, pág. 32: pasa de Industrial a Comercial, con portada nueva y el texto de la captura de Tenax.
    slug: 'nivelacion-terreno',
    seoTitle: 'Nivelación de terreno comercial en Santiago',
    category: 'comercial',
    servicio: 'movimiento-tierra',
    title: 'Adecuación y nivelación de terreno para instalaciones comerciales',
    location: 'Autopista Juan Pablo Duarte, km 5, Santiago',
    lead: 'Movimiento de tierras y acondicionamiento de una superficie de 7,300 m² para instalaciones comerciales.',
    body: [
      'El proyecto comprende la adecuación y nivelación del terreno ubicado en el área posterior de unas instalaciones comerciales del sector automotriz, en la autopista Juan Pablo Duarte, Santiago.',
      'El alcance contempla el desbroce de la capa vegetal en una superficie de 7,300 m² y la excavación de 4,745 m³ de material no clasificado, incluyendo su retiro y transporte hacia zonas de disposición.',
      'Los trabajos incorporan el acarreo de material de préstamo para el acondicionamiento del terreno, apoyados por labores de ingeniería y topografía para el control de niveles y la conformación de la superficie.',
    ],
    closing: [
      'La adecuación del terreno contempla un volumen de excavación equivalente a 0.65 m³ por cada metro cuadrado de superficie intervenida. La combinación de cortes, retiro de material y aporte de material de préstamo, bajo control topográfico, permite ajustar la configuración del terreno a las cotas requeridas para su posterior aprovechamiento comercial.',
    ],
    specs: [
      { label: 'Área de intervención', value: '7,300 m²' },
      { label: 'Volumen de excavación', value: '4,745 m³ en estado natural' },
      { label: 'Tipo de excavación', value: 'Material no clasificado' },
      { label: 'Distancia de acarreo', value: '5 km' },
      { label: 'Control técnico', value: 'Ingeniería y topografía' },
      { label: 'Año de referencia', value: '2025' },
    ],
    // Portada y panorámica; luego las tres fotos del Canva en el proceso constructivo, en su orden.
    fotos: ['nivelacion-terreno-2', 'nivelacion-terreno-3', 'nivelacion-terreno-2', 'nivelacion-terreno-1', 'nivelacion-terreno-3'],
  },
  {
    slug: 'colocacion-hormigon',
    seoTitle: 'Vaciado de hormigón sobre acero de refuerzo',
    title: 'Vaciado de hormigón sobre acero de refuerzo',
    category: 'industrial',
    servicio: 'hormigon-armado',
    body: ['Colocación del hormigón desde el camión hormigonera, extendido y nivelación de franjas sobre acero de refuerzo.'],
    fotos: ['colocacion-hormigon-2', 'colocacion-hormigon-1'],
  },
  {
    // Canva, pág. 29: texto leído de la miniatura del diseño (borrosa). PENDIENTE: confirmar cifras y el modelo de la
    // geomalla con Tenax.
    slug: 'muro-contencion-ab',
    seoTitle: 'Muro AB Wall, Km 13 de la Autopista Duarte',
    category: 'industrial',
    servicio: 'muros-contencion',
    title: 'Muro de contención mediante sistema AB Wall',
    lead: 'Construcción de muro de contención de 110 metros de longitud mediante un sistema modular de suelo reforzado.',
    body: [
      'El proyecto comprende la construcción de un muro de contención mediante el sistema AB Wall, con una altura total de 7.20 metros, incluyendo zapata, destinado a la contención de rellenos en instalaciones industriales.',
      'El sistema constructivo combina bloques modulares de hormigón con geomallas de refuerzo MacGrid, integradas al terreno para conformar una masa de suelo reforzado.',
      'La intervención contempla el replanteo topográfico, la conformación de una base de nivelación de hormigón, la instalación progresiva de bloques y geosintéticos, así como la compactación de la zona reforzada detrás del paramento.',
      'El sistema de drenaje incorpora grava, geotextil filtrante y tubería MacPipe de 4 pulgadas, destinados a facilitar la evacuación del agua y limitar la acumulación de presiones hidrostáticas detrás del muro.',
    ],
    closing: [
      'A diferencia de los muros convencionales de hormigón armado, el sistema AB Wall basa su funcionamiento en la interacción entre el suelo compactado y las geomallas de refuerzo. Estas movilizan esfuerzos de tensión dentro de la masa de suelo, mientras que los bloques modulares conforman el paramento exterior. La estabilidad del conjunto depende de la configuración de los refuerzos, las condiciones de compactación y el funcionamiento del sistema de drenaje posterior.',
    ],
    specs: [
      { label: 'Sistema constructivo', value: 'AB Wall — suelo reforzado con geomallas' },
      { label: 'Altura total', value: '7.20 m, incluyendo zapata' },
      { label: 'Longitud', value: '110 m' },
      { label: 'Paramento', value: 'Bloques modulares de hormigón' },
      { label: 'Sistema de refuerzo', value: 'Geomallas MacGrid' },
      { label: 'Sistema de drenaje', value: 'Grava, geotextil y tubería MacPipe de 4"' },
      { label: 'Base de nivelación', value: 'Hormigón' },
      { label: 'Control técnico', value: 'Topografía y ensayos de compactación' },
    ],
    fotos: ['muro-contencion-ab-1', 'muro-contencion-ab-2'],
  },
  {
    slug: 'cunetas',
    seoTitle: 'Cunetas de hormigón para drenaje de camino',
    title: 'Cunetas de hormigón con malla de refuerzo',
    category: 'industrial',
    servicio: 'cunetas',
    body: ['Cunetas de hormigón con malla de refuerzo a lo largo de un camino, para recoger y desviar el agua de lluvia.'],
    fotos: ['cunetas-2', 'cunetas-1'],
  },
  {
    slug: 'vallado-perimetral',
    seoTitle: 'Cerca de malla ciclónica en Baní, Peravia',
    title: 'Cerca perimetral de malla ciclónica',
    category: 'industrial',
    servicio: 'vallado-perimetral',
    body: ['Cerca de malla ciclónica galvanizada con alambre de púas sobre postes metálicos a lo largo del perímetro y del camino de acceso.'],
    fotos: ['vallado-perimetral-1', 'vallado-perimetral-2', 'vallado-perimetral-3'],
  },

  // Agroindustrial
  {
    // Canva, pág. 37: texto de la captura de Tenax. La portada se mantiene; la panorámica va a todo el ancho y la otra
    // vista aérea antes de la foto del montaje.
    slug: 'nave-acopio-mango-bani',
    seoTitle: 'Nave de empaque de mangos en Baní',
    category: 'agroindustrial',
    servicio: 'naves-industriales',
    title: 'Estructura metálica para nave de empaque de mangos',
    location: 'Baní, Peravia',
    lead: 'Fabricación y montaje de estructura metálica para instalaciones agroindustriales destinadas al empaque de mangos.',
    body: [
      'El proyecto comprende el suministro, fabricación, transporte y montaje de la estructura metálica de una nave destinada al empaque de mangos, ubicada en Baní, provincia Peravia.',
      'La estructura principal está conformada por columnas de perfiles W8×31, vigas principales W16×36 y W14×26, y vigas secundarias W10×19, W10×15 y W8×10, integradas mediante conexiones soldadas y empernadas.',
      'El sistema de fijación a los pedestales incorpora placas base de acero y pernos de anclaje de una pulgada de diámetro. La estructura secundaria de cubierta comprende correas tipo Z de 8 pulgadas, tirillas y tensores de acero.',
      'La cubierta está conformada por láminas de aluzinc natural calibre 26, complementadas con cumbreras, canaletas metálicas y bajantes pluviales de PVC.',
      'Los elementos de acero contemplan un tratamiento de protección superficial mediante base anticorrosiva y terminación en esmalte convencional.',
    ],
    closing: [
      'La configuración estructural de la nave establece una distribución de cargas desde la cubierta de aluzinc hacia las correas tipo Z, las vigas secundarias y principales, y las columnas W8×31. Las placas base y los pernos de anclaje constituyen la conexión entre la superestructura metálica y los pedestales de cimentación, mientras que las tirillas y los tensores contribuyen a la estabilidad de la estructura secundaria de cubierta.',
    ],
    specs: [
      { label: 'Uso de la edificación', value: 'Empaque de productos agrícolas' },
      { label: 'Sistema estructural', value: 'Perfiles laminados de acero tipo W' },
      { label: 'Columnas', value: 'W8×31' },
      { label: 'Vigas principales', value: 'W16×36 y W14×26' },
      { label: 'Vigas secundarias', value: 'W10×19, W10×15 y W8×10' },
      { label: 'Placas base', value: '15" × 11" × 1"' },
      { label: 'Pernos de anclaje', value: 'Ø 1"' },
      { label: 'Sistema de conexión', value: 'Uniones soldadas y empernadas con pernos A325' },
      { label: 'Estructura secundaria de cubierta', value: 'Correas tipo Z de 8"' },
      { label: 'Cubierta', value: 'Aluzinc natural calibre 26' },
      { label: 'Protección superficial', value: 'Base anticorrosiva y esmalte convencional' },
      { label: 'Año de referencia', value: '2018' },
    ],
    fotos: ['nave-mango-bani-aerea', 'nave_empaque_mango_bani_3', 'nave_empaque_mango_bani_2', 'nave-industrial-bani'],
  },

  // Institucional y educativo
  {
    slug: 'techo-tijerillas-escuela',
    seoTitle: 'Techo de tijerillas para comedor escolar',
    category: 'institucional-educativo',
    servicio: 'estructura-metalica',
    body: ['Cubierta del comedor de una escuela sobre tijerillas de tubo de acero, que cubren todo el salón sin columnas intermedias.'],
    fotos: ['techo-tijerillas-1', 'techo-tijerillas-2'],
  },
  {
    // Proyecto comercial, no educativo (corrección de Tenax).
    slug: 'techo-policarbonato',
    seoTitle: 'Techo de policarbonato con arcos metálicos',
    category: 'comercial',
    servicio: 'estructura-metalica',
    body: [
      'Techo curvo de policarbonato sobre arcos metálicos en un pasillo de acceso: deja pasar la luz natural y protege de la lluvia y los rayos UV.',
    ],
    fotos: ['techo-policarbonato-1', 'techo-policarbonato-2'],
  },
  {
    slug: 'cancha-boveda-tubular',
    seoTitle: 'Cancha de baloncesto con bóveda tubular',
    category: 'institucional-educativo',
    servicio: 'estructura-metalica',
    body: ['Cancha de baloncesto cubierta por una bóveda de estructura tubular de acero.'],
    fotos: ['cancha-boveda-tubular-1'],
  },

  // Puentes
  {
    // Canva, pág. 26: textos y datos leídos de la miniatura del diseño. PENDIENTE: la tabla "Datos técnicos adicionales".
    slug: 'puente-arroyo-cachon',
    seoTitle: 'Puente sobre el Arroyo Cachón, Santo Domingo Este',
    category: 'puentes',
    servicio: 'puentes-alcantarillados',
    title: 'Puente sobre el Arroyo Cachón',
    location: 'Santo Domingo Este',
    lead: 'Infraestructura de puente para el cruce de la línea de impulsión del Acueducto Oriental.',
    body: [
      'El proyecto comprende la construcción de un puente estructural sobre el arroyo Cachón, destinado al soporte y cruce de una tubería de impulsión de 48 pulgadas de diámetro, como parte del programa de ampliación del Acueducto Oriental y Transferencia a Santo Domingo Este.',
      'El sistema estructural comprende cimentaciones profundas mediante pilotes metálicos HP14×73, zapatas, pilas y estribos de hormigón armado, integrados a una superestructura de acero estructural.',
      'La infraestructura se complementa con un tablero de hormigón armado, apoyos para la tubería, escaleras de acceso y barandas de seguridad, facilitando las labores de inspección y mantenimiento de la conducción hidráulica.',
    ],
    specs: [
      { label: 'Proyecto', value: 'Ampliación del Acueducto Oriental' },
      { label: 'Diámetro de tubería', value: '48 pulgadas' },
      { label: 'Cimentación profunda', value: 'Pilotes metálicos HP14×73' },
      { label: 'Entidad promotora', value: 'CAASD' },
    ],
    fotos: [
      'puentes_superestructura_puente_para_uso_tuberia_sobre_rio_ozama_portada',
      'puentes_superestructura_puente_para_uso_tuberia_sobre_rio_ozama_2',
      'puentes_superestructura_puente_para_uso_tuberia_sobre_rio_ozama',
      'infraestructura_vial_y_puentes_rio_cachon',
    ],
  },
  {
    // Canva, pág. 27: texto de la captura de Tenax; portada, foto aérea y proceso constructivo se mantienen.
    slug: 'puente-alcantarillado',
    seoTitle: 'Cruce vehicular y alcantarillado en El Soco',
    category: 'puentes',
    servicio: 'puentes-alcantarillados',
    title: 'Cruce vehicular y alcantarillado – El Soco',
    location: 'El Soco, San Pedro de Macorís',
    lead: 'Construcción de cruce vehicular de 222 metros lineales mediante terraplén compactado, pavimento rígido y alcantarillado transversal.',
    body: [
      'El proyecto comprende la adecuación de un cruce de cañada en El Soco, San Pedro de Macorís, mediante la construcción de infraestructura vial destinada a garantizar la continuidad del tránsito vehicular y del flujo hidráulico del cauce.',
      'La intervención contempla la preparación de la subrasante, excavaciones mecánicas y conformación de terraplenes mediante la colocación y compactación de material en capas de espesor no superior a 30 cm, con densidades especificadas del 95 % y 98 % del Proctor Modificado.',
      'La superficie de rodadura está conformada por una losa de hormigón de resistencia f′c = 250 kg/cm², con un espesor promedio de 15 cm y malla de refuerzo de acero de 100 × 100 × 5 mm.',
      'El sistema de alcantarillado transversal incorpora seis tuberías de hormigón armado de 48 pulgadas de diámetro, conforme a la norma ASTM C76 Clase III, complementadas con lechos de asiento, losas y cabezales de hormigón armado.',
      'Los trabajos incluyen la protección de taludes mediante mortero reforzado, malla de acero, bastones de anclaje y dentellones de hormigón empedrado, así como la instalación de elementos de señalización y balizamiento lateral.',
    ],
    closing: [
      'La configuración del cruce mediante una batería de seis conductos de hormigón armado permite mantener la continuidad hidráulica del cauce bajo el terraplén vial. Los cabezales de hormigón delimitan los extremos del alcantarillado, mientras que la protección de taludes con mortero reforzado y dentellones está destinada a reducir los procesos de erosión y socavación. El pavimento rígido distribuye las cargas vehiculares sobre las capas de material compactado que conforman el terraplén.',
    ],
    specs: [
      { label: 'Longitud del vial', value: '222 metros lineales' },
      { label: 'Superficie de intervención', value: '888 m²' },
      { label: 'Volumen de terraplén', value: '896.49 m³' },
      { label: 'Sistema de pavimentación', value: 'Pavimento rígido de hormigón armado' },
      { label: 'Espesor del pavimento', value: '15 cm promedio' },
      { label: 'Resistencia del hormigón', value: 'f′c = 250 kg/cm²' },
      { label: 'Sistema de drenaje transversal', value: '6 tuberías de hormigón armado de Ø 48"' },
      { label: 'Norma de tuberías', value: 'ASTM C76, Clase III' },
      { label: 'Protección de taludes', value: 'Mortero reforzado de 7 cm de espesor' },
      { label: 'Pendiente de taludes', value: '1.5H:1V' },
      { label: 'Compactación especificada', value: '95 % y 98 % Proctor Modificado' },
      { label: 'Año de referencia', value: '2023' },
    ],
    fotos: [
      'puente-alcantarillado-3',
      'puente-alcantarillado-1',
      'puente-alcantarillado-5',
      'puente-alcantarillado-8',
      'puente-alcantarillado-7',
      'puente-alcantarillado-4',
      'puente-alcantarillado-6',
      'puente-alcantarillado-2',
    ],
  },
];

const categoryById = new Map(categories.map((c) => [c.id, c]));

export const portfolio: PortfolioProject[] = seeds.map((p) => {
  const service = getService(p.servicio);
  if (!service) throw new Error(`Proyecto ${p.slug}: no existe el servicio "${p.servicio}"`);
  const category = categoryById.get(p.category)!;
  const [main, feature, ...rest] = p.fotos;
  const cover: { title: string; location?: string } = obraPhotos[main];
  const title = p.title ?? cover.title;
  const location = p.location ?? cover.location;
  return {
    slug: p.slug,
    href: `${category.href}${p.slug}/`,
    category,
    title,
    seoTitle: p.seoTitle,
    location,
    service: { title: service.title, href: `/servicios/${service.slug}/` },
    summary: p.lead ?? p.body[0],
    lead: p.lead,
    body: p.body,
    closing: p.closing ?? [],
    specs: p.specs ?? [],
    cover: obraThumb(main),
    feature: feature ? obraThumb(feature) : undefined,
    featureInline: p.featureInline ?? false,
    gallery: rest.map(obraThumb),
  };
});

export const projectsIn = (category: PortfolioCategoryId): PortfolioProject[] => portfolio.filter((p) => p.category.id === category);
