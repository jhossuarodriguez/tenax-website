import type { APIRoute } from 'astro';
import { site } from '@/data/site';
import { services } from '@/data/services';
import { categories, portfolio, projectsIn } from '@/data/portfolio';

/**
 * llms.txt (llmstxt.org): resumen del sitio en Markdown para asistentes de IA. Es opcional y Google no lo usa;
 * se genera en el build desde los mismos datos que las páginas para que no se desactualice.
 */
export const GET: APIRoute = ({ site: base }) => {
  const url = (path: string) => new URL(path, base).href;
  const { contact, business } = site;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${business.legalName}: constructora dominicana fundada en ${business.foundingYear}, con oficina en Piantini, ${business.locality}. Construye naves industriales y estructuras metálicas, hace movimiento de tierras, pavimentos, puentes y obras civiles en toda la República Dominicana, con maquinaria propia.`,
    '',
    `- Teléfono y WhatsApp: ${contact.phone}`,
    `- Correo: ${contact.email}`,
    `- Dirección: ${contact.address}`,
    `- Horario: ${contact.hours}`,
    '',
    '## Servicios',
    '',
    ...services.map((s) => `- [${s.title}](${url(`/servicios/${s.slug}/`)}): ${s.tagline}`),
    '',
    '## Proyectos',
    '',
    ...categories
      .filter((c) => projectsIn(c.id).length > 0)
      .map((c) => `- [${c.title}](${url(c.href)}): ${c.intro} (${projectsIn(c.id).length} proyectos)`),
    '',
    '### Proyectos documentados',
    '',
    ...portfolio.map((p) => `- [${p.title}](${url(p.href)})${p.location ? `, ${p.location}` : ''}`),
    '',
    '## Empresa',
    '',
    `- [Sobre nosotros](${url('/sobre-nosotros/')}): trayectoria, equipo y seguridad`,
    `- [Equipos](${url('/equipos/')}): fichas técnicas de la maquinaria propia`,
    `- [Sectores](${url('/sectores/')})`,
    `- [Galería](${url('/galeria/')})`,
    `- [Contacto y cotizaciones](${url('/contacto/')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
