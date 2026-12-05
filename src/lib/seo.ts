/** Límite práctico de Google para la meta descripción antes de cortarla con "…". */
const DESCRIPTION_MAX = 158;

/**
 * Ajusta una meta descripción al límite: si sobra, la corta en el último punto que quepa y, si no hay ninguno,
 * en la última palabra completa con "…". Así Google no la trunca a mitad de frase.
 */
export const fitDescription = (text: string, max = DESCRIPTION_MAX): string => {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const sentence = cut.lastIndexOf('. ');
  if (sentence >= max * 0.6) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '')}…`;
};

/** Junta frases con punto final, sin duplicar el punto si la frase ya lo trae. */
export const sentences = (...parts: (string | undefined)[]): string =>
  parts
    .filter((p): p is string => Boolean(p?.trim()))
    .map((p) => p.trim().replace(/[.]$/, '') + '.')
    .join(' ');
