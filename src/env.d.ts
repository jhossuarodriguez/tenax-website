interface ImportMetaEnv {
  /** ID de medición de Google Analytics 4 ("G-XXXXXXXXXX"); sin él no se carga Analytics. */
  readonly PUBLIC_GA_ID?: string;
}

interface Window {
  /** gtag de Google Analytics; solo existe si PUBLIC_GA_ID está definido. */
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
}
