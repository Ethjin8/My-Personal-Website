// Server-safe (no React). The desktop homepage is laid out on a DESK_REF_W x DESK_REF_H design
// canvas, zoomed uniformly to fit the viewport so cards, contents and gaps scale together.

export const DESK_REF_W = 1440;
export const DESK_REF_H = 760;

/** Screens that get the desk layout. Mirrored by the `desk` / `not-desk` variants in app/globals.css. */
export const DESK_QUERY =
  "(min-width: 1280px) and (min-height: 740px) and (min-aspect-ratio: 13/10)";
export const NOT_DESK_QUERY = `not all and ${DESK_QUERY}`;

/**
 * Inline <head> script, run before first paint and on every viewport change. Sets on <html>:
 * --desk-scale (largest zoom at which the canvas fits) and --desk-w / --desk-h (canvas size in
 * design px). `.site-zoom` reuses the scale so the navbar and other pages match the homepage.
 */
export const DESK_SCALE_SCRIPT = `(function(){var d=document.documentElement;function f(){var w=d.clientWidth,h=d.clientHeight,s=Math.min(w/${DESK_REF_W},h/${DESK_REF_H});d.style.setProperty("--desk-scale",s);d.style.setProperty("--desk-w",w/s+"px");d.style.setProperty("--desk-h",h/s+"px")}f();addEventListener("resize",f);if(window.ResizeObserver)new ResizeObserver(f).observe(d)})()`;
