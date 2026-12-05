import type { ImageAsset, NavItem, PageHeroData } from '@/types/common';

/** Estilo del distintivo de código (badge sobre la imagen y caja del kicker). */
export type SectorBadgeVariant = 'signal' | 'caution' | 'steel' | 'ink' | 'outline';

export interface Sector {
  /** Ancla usada por los chips del hero (#id). */
  id: string;
  /** Código de dos letras mostrado en el badge. */
  code: string;
  /** Número grande con contorno ("01"). Opcional: el último sector del original no lo tiene. */
  number?: string;
  /** Etiqueta del chip del hero. */
  chipLabel: string;
  kicker: string;
  title: string;
  description: string;
  tags: string[];
  /** Servicios y categorías de proyectos del sector (enlaces internos bajo la descripción). */
  links: NavItem[];
  image: ImageAsset;
  badge: SectorBadgeVariant;
}


export interface SectorsPageData {
  /** Título (sin el sufijo de la marca) y descripción para buscadores y redes. */
  seo: { title: string; description: string };
  hero: PageHeroData;
  sectors: Sector[];
}
