import type { Metadata } from "next";

export const SITIO = "https://integracolombia.co";

export const DESCRIPCION =
  "Software para ISP en Colombia: MikroTik, OLT, RADIUS, facturación electrónica DIAN, pagos en línea y CRM de WhatsApp con IA. Corte y reconexión automáticos.";

const IMAGEN = { url: "/og.png", width: 1200, height: 630, alt: "Integra — Software para ISP en Colombia" };

/** Metadatos de una página: título, canónica y la tarjeta que se ve al compartir el enlace. */
export function metadatos({ ruta, titulo, descripcion }: { ruta: string; titulo: string; descripcion: string }): Metadata {
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: { title: titulo, description: descripcion, url: ruta, siteName: "Integra Colombia", locale: "es_CO", type: "website", images: [IMAGEN] },
    twitter: { card: "summary_large_image", title: titulo, description: descripcion, images: [IMAGEN] },
  };
}

export const organizacion = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITIO}/#organizacion`,
  name: "Integra Colombia S.A.S.",
  alternateName: "Integra",
  url: SITIO,
  logo: `${SITIO}/marca/simbolo.png`,
  description: DESCRIPCION,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+57-320-690-9290",
    contactType: "sales",
    areaServed: "CO",
    availableLanguage: "es",
  },
};

export const sitioWeb = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITIO}/#sitio`,
  name: "Integra Colombia",
  url: SITIO,
  inLanguage: "es-CO",
  publisher: { "@id": `${SITIO}/#organizacion` },
};
