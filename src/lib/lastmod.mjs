// @ts-check
import { execFileSync } from 'node:child_process';

/**
 * Fecha de última modificación (lastmod del sitemap) a partir del historial de git: el último commit que tocó los
 * archivos de los que sale cada página. Así Google ve una fecha real por sección, no la del build en todas.
 *
 * En un clon superficial (Vercel clona con poca profundidad) el commit más antiguo disponible parece haber creado
 * todos los archivos y daría fechas falsas: en ese caso no se publica lastmod. En Vercel se activa con la variable
 * de entorno VERCEL_DEEP_CLONE=true.
 */

/** @param {string[]} args */
const git = (args) => {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
};

const fullHistory = git(['rev-parse', '--is-shallow-repository']) === 'false';

/** Archivos de los que sale cada sección, del prefijo más específico al más general. */
const sources = [
  ['/servicios/', ['src/data/services.ts', 'src/pages/servicios', 'src/data/portfolio.ts']],
  ['/proyectos/', ['src/data/portfolio.ts', 'src/data/obras.ts', 'src/pages/proyectos']],
  ['/equipos/', ['src/data/equipment.ts', 'src/data/machine-sheets.ts', 'src/pages/equipos']],
  ['/galeria/', ['src/data/gallery.ts', 'src/data/obras.ts', 'src/components/gallery']],
  ['/sectores/', ['src/data/sectors.ts', 'src/pages/sectores.astro', 'src/components/sectors']],
  ['/sobre-nosotros/', ['src/data/about.ts', 'src/pages/sobre-nosotros.astro', 'src/components/about']],
  ['/contacto/', ['src/data/contact.ts', 'src/pages/contacto.astro', 'src/components/contact']],
  ['/', ['src/data/home.ts', 'src/pages/index.astro', 'src/components/home']],
];

/** @type {Map<string, string>} */
const cache = new Map();

/**
 * @param {string} pageUrl URL absoluta de la página.
 * @returns {string | undefined} Fecha ISO 8601, o nada si no hay historial completo.
 */
export const lastmodFor = (pageUrl) => {
  if (!fullHistory) return undefined;
  const { pathname } = new URL(pageUrl);
  const entry = sources.find(([prefix]) => pathname.startsWith(/** @type {string} */ (prefix)));
  if (!entry) return undefined;
  const key = /** @type {string} */ (entry[0]);
  if (!cache.has(key)) cache.set(key, git(['log', '-1', '--format=%cI', '--', ...(/** @type {string[]} */ (entry[1]))]));
  return cache.get(key) || undefined;
};
