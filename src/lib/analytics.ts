// Medición del sitio: Google Analytics 4 + Microsoft Clarity.
//
// - GA4 mide visitas, de dónde llegan, qué páginas recorren y los eventos de
//   abajo (WhatsApp, correo, asistente). Las vistas de página de la navegación
//   interna las toma GA4 solo ("medición mejorada" con cambios del historial).
// - Clarity graba las sesiones (sin datos personales) y arma mapas de calor.
// Solo se cargan en el dominio real, para no ensuciar los datos con pruebas locales.

export const GA_ID = "G-TEXGV56ZMH";
export const CLARITY_ID = "zxacazssbi";
const PROD_HOSTS = ["brayanroa.com", "www.brayanroa.com"];

type Params = Record<string, string | number | boolean | undefined>;

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
        clarity?: (...args: unknown[]) => void;
    }
}

export const isProd = () => typeof window !== "undefined" && PROD_HOSTS.includes(window.location.hostname);

/** Registra un evento en GA4 y lo marca en Clarity para filtrar grabaciones. */
export function track(name: string, params: Params = {}) {
    if (!isProd()) return;
    const data = { page_path: window.location.pathname, ...params };
    try {
        window.gtag?.("event", name, data);
    } catch {
        /* sin analítica no se rompe nada */
    }
    try {
        window.clarity?.("event", name);
    } catch {
        /* idem */
    }
}

/** Dónde está el enlace en la página (encabezado, pie, una sección…), para saber qué botón funciona. */
function placeOf(el: Element): string {
    const marked = el.closest("[data-track-place]");
    if (marked) return marked.getAttribute("data-track-place") || "marcado";
    if (el.closest("header")) return "encabezado";
    if (el.closest("footer")) return "pie";
    if (el.closest("[role=dialog]")) return "asistente";
    const section = el.closest("section[id], section");
    if (section?.id) return section.id;
    const h = section?.querySelector("h1, h2");
    return h?.textContent?.trim().slice(0, 40) || "contenido";
}

let started = false;

/** Escucha los clics de toda la página una sola vez. */
export function startClickTracking() {
    if (started || typeof document === "undefined") return;
    started = true;
    document.addEventListener(
        "click",
        (e) => {
            const a = (e.target as Element | null)?.closest?.("a[href], [data-track]");
            if (!a) return;
            const custom = a.getAttribute("data-track");
            const label = (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 60);
            const place = placeOf(a);
            if (custom) {
                track(custom, { label, place });
                return;
            }
            const href = a.getAttribute("href") || "";
            if (/wa\.me|whatsapp\.com/i.test(href)) track("whatsapp_click", { label, place });
            else if (href.startsWith("mailto:")) track("email_click", { label, place });
            else if (href.startsWith("tel:")) track("phone_click", { label, place });
            else if (/^https?:\/\//.test(href) && !href.includes(window.location.hostname))
                track("outbound_click", { label, place, link_url: href.slice(0, 100) });
            else if (a.closest("main") && /btn|rounded-full|bg-brand/.test(a.className)) track("cta_click", { label, place, link_url: href });
        },
        { capture: true },
    );
}

/** Código de GA4 y Clarity para el <head>. */
export const ANALYTICS_SNIPPET = `(function(){
var h=location.hostname;if(${JSON.stringify(PROD_HOSTS)}.indexOf(h)<0)return;
var s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};
gtag('js',new Date());gtag('config','${GA_ID}');
(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");
})();`;
