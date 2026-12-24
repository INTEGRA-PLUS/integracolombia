import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Clientes from "../components/Clientes";
import { ChatEjemplo } from "../components/Crm";
import CtaFinal from "../components/CtaFinal";
import EscenaAntenas from "../components/EscenaAntenas";
import Footer from "../components/Footer";
import { EscenaAuditoria, EscenaBandeja, EscenaWeb } from "../components/escenas";
import Icon from "../components/Icon";
import { RecorridoPago } from "../components/IntegraPay";
import JsonLd from "../components/JsonLd";
import Navbar from "../components/Navbar";
import Reveal from "../components/Reveal";
import { WaButton } from "../components/Ui";
import WhatsAppFlotante from "../components/WhatsAppFlotante";
import { productos } from "../lib/productos";
import { SITIO, metadatos } from "../lib/seo";

// Ilustración de la cabecera de cada producto y de las secciones que llevan una.
const cabecera: Record<string, React.ReactNode> = {
  "software-para-isp": <EscenaAntenas />,
  "crm-whatsapp": <ChatEjemplo />,
  "integra-pay": <RecorridoPago />,
  "paginas-web": <EscenaWeb />,
};
const escenas = { bandeja: <EscenaBandeja />, auditoria: <EscenaAuditoria /> };

type Props = { params: Promise<{ producto: string }> };

// Solo existen las páginas de lib/productos.ts; cualquier otra ruta es 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return productos.map((p) => ({ producto: p.slug }));
}

async function buscar(params: Props["params"]) {
  const { producto } = await params;
  return productos.find((p) => p.slug === producto) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await buscar(params);
  return metadatos({ ruta: `/${p.slug}`, titulo: p.titulo, descripcion: p.descripcion });
}

/** Página propia de cada producto. El título y la introducción no se animan: se ven desde el primer momento. */
export default async function PaginaProducto({ params }: Props) {
  const p = await buscar(params);
  const url = `${SITIO}/${p.slug}`;

  return (
    <main className="relative noise overflow-hidden bg-ink-950 text-ink-50">
      <JsonLd
        datos={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: p.nombre,
            description: p.descripcion,
            url,
            areaServed: { "@type": "Country", name: "Colombia" },
            provider: { "@id": `${SITIO}/#organizacion` },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Inicio", item: SITIO },
              { "@type": "ListItem", position: 2, name: p.nombre, item: url },
            ],
          },
        ]}
      />
      <Navbar />

      <section className="relative isolate pt-28 pb-16 md:pt-36 md:pb-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#0c1c4a_0%,#000c32_60%)]" />
          <div className="absolute inset-0 grid-bg opacity-40 mask-fade-radial" />
          <div className="absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-mint-500/15 blur-[120px]" />
          <div className="absolute -right-32 top-10 h-[32rem] w-[32rem] rounded-full bg-[#2a5bd7]/25 blur-[140px]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
        </div>
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <nav aria-label="Ruta de navegación" className="text-sm text-ink-300">
            <a href="/" className="hover:text-white">Inicio</a> <span aria-hidden>/</span> <span aria-current="page">{p.nombre}</span>
          </nav>
          <div className="mt-8 grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
            <div>
              {p.logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.logo.src} alt={p.nombre} width={p.logo.w} height={p.logo.h} className={`mb-8 w-auto ${p.logo.clase}`} />
              )}
              <p className="inline-flex items-center gap-2 rounded-full border border-mint-400/25 bg-mint-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-mint-300">
                <span className="h-1.5 w-1.5 rounded-full bg-mint-400" />
                {p.etiqueta}
              </p>
              <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl">
                {p.h1} <span className="text-gradient-mint">{p.h1Resaltado}</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-200 sm:text-lg">{p.intro}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                <WaButton mensaje={p.mensaje}>{p.boton}</WaButton>
                {p.enlaceExterno && (
                  <a href={p.enlaceExterno.href} className="text-sm font-semibold text-mint-300 underline-offset-4 hover:text-white hover:underline">
                    {p.enlaceExterno.texto} <span aria-hidden>→</span>
                  </a>
                )}
              </div>
            </div>
            <div className="min-w-0">{cabecera[p.slug]}</div>
          </div>
        </div>
      </section>

      {p.slug === "software-para-isp" && <Clientes />}

      {p.secciones.map((s, n) => (
        <section key={s.titulo} className="relative py-14 md:py-20">
          {n % 2 === 0 && <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-ink-900/60 to-transparent" />}
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <Reveal className="mx-auto max-w-3xl text-center">
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">{s.titulo}</h2>
              <p className="mt-4 text-base leading-relaxed text-ink-200 sm:text-lg">{s.texto}</p>
            </Reveal>
            <div className={s.escena ? "mt-12 grid items-center gap-10 lg:grid-cols-2" : "mt-12"}>
              {s.escena && <Reveal className="min-w-0">{escenas[s.escena]}</Reveal>}
              <div className={`grid gap-4 ${s.escena && s.tarjetas.length < 4 ? "" : "sm:grid-cols-2"} ${s.escena || s.tarjetas[0].puntos ? "" : s.tarjetas.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                {s.tarjetas.map((t, i) => (
                  <Reveal as="article" key={t.titulo} delay={(i % 4) * 60} className="group rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.05] to-transparent p-6 hover:border-mint-300/30">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint-500/15 text-mint-300 transition-colors group-hover:bg-mint-500 group-hover:text-ink-950">
                      <Icon name={t.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold text-white">{t.titulo}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-200">{t.texto}</p>
                    {t.puntos && (
                      <ul className="mt-4 space-y-2.5 border-t border-white/[0.06] pt-4">
                        {t.puntos.map((x) => (
                          <li key={x} className="flex gap-3 text-sm leading-relaxed text-ink-100">
                            <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-mint-400" />
                            {x}
                          </li>
                        ))}
                      </ul>
                    )}
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="relative mx-auto max-w-4xl px-5 py-12 sm:px-6 md:py-16">
        <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">Preguntas frecuentes</h2>
        <dl className="mt-8 space-y-4">
          {p.preguntas.map(([q, a]) => (
            <div key={q} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6">
              <dt className="font-semibold text-white">{q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink-200">{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="relative mx-auto max-w-7xl px-5 pt-4 sm:px-6">
        <h2 className="font-display text-2xl font-semibold text-white">Se conecta con</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {productos.filter((o) => o.slug !== p.slug).map((o) => (
            <li key={o.slug}>
              <a href={`/${o.slug}`} className="flex h-full flex-col items-center justify-between gap-5 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 text-center font-semibold text-white transition-colors hover:border-mint-300/40">
                <span className="flex h-20 items-center">
                  {o.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={o.logo.src} alt="" width={o.logo.w} height={o.logo.h} loading="lazy" className={o.logo.h < 200 ? "h-9 w-auto" : "h-20 w-auto"} />
                  ) : (
                    <Icon name="globe" className="h-12 w-12 text-mint-300" />
                  )}
                </span>
                <span>
                  {o.nombre} <span aria-hidden className="text-mint-300">→</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <CtaFinal />
      <Footer />
      <WhatsAppFlotante />
    </main>
  );
}
