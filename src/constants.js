export const CV_VERSION = "v3.12";
export const DATE = "12/2026";
// The cv-latest release's PDF under the fixed name CI gives it (.github/workflows/build-and-publish.yml).
export const PDF_URL = "https://github.com/mrtysn/cv/releases/download/cv-latest/Mert_Yasin_CV.pdf";
export const PDF_SCALE = 0.92; // PDF generation scale (0.1-2.0). Lower = smaller content, higher = larger content

/**
 * Controls that only appear on the dev server, not on the deployed CV.
 *
 * Gated on NODE_ENV rather than the hostname because a hostname read during
 * render breaks prerendering: scripts/prerender.js runs the tree in node with
 * no `window`, and any divergence between what it renders and what the browser
 * renders makes React throw the prerendered markup away. esbuild and CRA both
 * inline NODE_ENV at build time, so the two agree by construction.
 *
 * The dev server shows the page as the deployed build shows it by default, so
 * what you edit against is what visitors get. `?toggles` opts back in to the
 * controls for the rare case of exercising them.
 *
 * The NODE_ENV test is deliberately first: in a production build it folds to
 * `false` before the URL is ever read, so the expression is a constant, the
 * gated components are stripped from the bundle, and no parameter can
 * reintroduce them at runtime and desync from the prerendered markup. Read once
 * at module load, so adding or removing the parameter needs a reload.
 *
 * The URL parameters these controls set (?verbose, ?hide) are also
 * development-only: production builds ignore them (see utils/urlState.js), so
 * the live site always shows the default view. The capability survives for
 * dev and for one-off PDF renders through generate-pdf-local.
 */
export const SHOW_DEV_CONTROLS =
  process.env.NODE_ENV !== "production" &&
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).has("toggles");
