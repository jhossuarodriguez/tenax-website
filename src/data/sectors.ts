import type { ImageAsset, NavItem, Sector, SectorBadgeVariant, SectorsPageData } from '@/types';
import { obraThumb } from '@/data/obras';
import { categoryLabels, projectPhotos, shortLocation, type ProjectCategory } from '@/data/projects';

interface SectorSeed {
  id: string;
  code: string;
  title: string;
  /** Categorías de proyecto que agrupa (de ahí salen el número de proyectos y las ubicaciones). */
  categories: ProjectCategory[];
  description: string;
  /** Foto de obra de "FOTOS TENAX" si la hay; si no, la del sitio anterior. */
  image: ImageAsset;
  badge: SectorBadgeVariant;
  links: NavItem[];
}

/** Sectores = categorías de los proyectos de Tenax; las descripciones vienen de sus servicios y proyectos. */
const seeds: SectorSeed[] = [
  {
    id: 'paneles-solares',
    code: 'PS',
    title: categoryLabels['paneles-solares'],
    categories: ['paneles-solares'],
    description:
      'Ejecución de trabajos de hincado de perfiles metálicos, ensamblaje y montaje de estructuras de soporte e instalación de módulos fotovoltaicos, con control de alineación, nivelación, inclinación y fijaciones conforme a las especificaciones técnicas del sistema.',
    image: obraThumb('parque-fotovoltaico-sabana-de-la-mar'),
    badge: 'signal',
    links: [{ label: 'Proyectos de energía', href: '/proyectos/energia/' }],
  },
  {
    id: 'naves-industriales',
    code: 'NI',
    title: categoryLabels['naves-industriales'],
    categories: ['naves-industriales'],
    description: 'Diseñamos, fabricamos e instalamos estructuras metálicas de alta calidad para proyectos industriales, comerciales y residenciales.',
    image: obraThumb('nave-industrial-3'),
    badge: 'caution',
    links: [
      { label: 'Construcción de naves industriales', href: '/servicios/naves-industriales/' },
      { label: 'Proyectos industriales', href: '/proyectos/industrial/' },
    ],
  },
  {
    id: 'pavimentos-cimentaciones',
    code: 'PC',
    title: categoryLabels['pavimentos-cimentaciones'],
    categories: ['pavimentos-cimentaciones'],
    description: 'Ejecutamos obras de hormigón armado con los más altos estándares de calidad, desde cimentaciones hasta estructuras completas.',
    image: obraThumb('pavimento-1'),
    badge: 'steel',
    links: [
      { label: 'Pavimentos', href: '/servicios/pavimentos/' },
      { label: 'Hormigón armado', href: '/servicios/hormigon-armado/' },
    ],
  },
  {
    id: 'remodelaciones',
    code: 'RE',
    title: 'Remodelaciones',
    categories: ['remodelacion', 'estructura-metalica'],
    description:
      'Ejecución de remodelaciones y adecuaciones de edificaciones existentes, incluyendo demoliciones controladas, modificaciones de distribución interior, intervenciones en elementos constructivos, trabajos de albañilería, revestimientos y terminaciones, conforme a las especificaciones técnicas y necesidades funcionales de cada espacio.',
    image: obraThumb('remodelaciones'),
    badge: 'ink',
    links: [
      { label: 'Reforzamiento estructural', href: '/servicios/retrofit/' },
      { label: 'Estructuras metálicas', href: '/servicios/estructura-metalica/' },
    ],
  },
];

export const sectors: Sector[] = seeds.map((s, i) => {
  const photos = Object.values(projectPhotos).filter((p) => s.categories.includes(p.category));
  const projects = new Set(photos.map((p) => `${p.title}|${p.location}`)).size;
  return {
    id: s.id,
    code: s.code,
    number: String(i + 1).padStart(2, '0'),
    chipLabel: s.title,
    kicker: `${projects} ${projects === 1 ? 'proyecto realizado' : 'proyectos realizados'}`,
    title: s.title,
    description: s.description,
    tags: [...new Set(photos.map((p) => shortLocation(p.location)))],
    links: s.links,
    image: s.image,
    badge: s.badge,
  };
});


export const sectorsPage: SectorsPageData = {
  seo: {
    title: 'Sectores que atendemos',
    description:
      'Paneles solares, naves industriales, pavimentos y cimentaciones, remodelaciones y control de acceso: los sectores en los que construimos en toda la RD.',
  },
  hero: {
    breadcrumbs: [{ label: 'Inicio', href: '/' }, { label: 'Sectores' }],
    eyebrow: 'Sectores',
    title: 'Nuestros',
    titleEmphasis: 'Sectores',
    subtitle: 'Paneles solares, naves industriales, pavimentos y cimentaciones, y remodelaciones en toda la República Dominicana.',
    strip: ['Logístico', 'Agroindustrial', 'Energético', 'Turístico'],
  },
  sectors,
};
