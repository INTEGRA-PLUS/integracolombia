import EscenaAntenas from "./EscenaAntenas";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { SectionHeader, WaButton } from "./Ui";

// Todo lo de aquí existe hoy en la plataforma (verificado contra el código y las guías de integra2.0).
const antenas = [
  "Integra encuentra sola tus antenas y AP: Ubiquiti, MikroTik, Mimosa y Cambium.",
  "Señal, ruido, CCQ y tasas de cada AP y de cada cliente, sin entrar al equipo (Ubiquiti airMAX y MikroTik wireless).",
  "Histórico de señal por cliente: ves quién se cae con la lluvia o en las horas de más uso.",
  "En el contrato: la cadena Integra → AP → antena con la latencia en vivo, y el aviso si el cliente está en otro AP.",
  "Reinicia la antena del cliente y revisa su puerto LAN desde el contrato.",
  "Mapa inalámbrico, y cada antena unida al contrato de su cliente.",
];

const pilares = [
  {
    icon: "key",
    sigla: "RADIUS",
    titulo: "RADIUS de Integra",
    resumen: "El PPPoE de tus clientes se autentica directo desde sus contratos.",
    puntos: [
      "Sin secrets que mantener en el router: el usuario es el contrato.",
      "El router recibe la IP fija, el perfil y la velocidad del plan de cada cliente.",
      "El cortado entra a la lista de morosos e Integra le cierra la sesión.",
      "Te cambias con los clientes conectados: nadie se cae.",
      "Cada conexión queda registrada.",
    ],
    mensaje: "Hola, quiero pasar el PPPoE de mi ISP al RADIUS de Integra.",
  },
  {
    icon: "wifi",
    sigla: "ACS · TR-069",
    titulo: "ACS para tus ONU",
    resumen: "Ya viene conectado: no montas ni mantienes un servidor TR-069.",
    puntos: [
      "Cada ONU se une sola a su contrato por el serial.",
      "Cambio de la clave WiFi en 2,4 y 5 GHz, desde la oficina o desde la app del cliente.",
      "IPv6 de doble pila en todas tus ONU, por lotes y con opción de revertir.",
      "Entra a la página de la ONU sin ir a la casa del cliente.",
      "Cada cambio queda registrado en el contrato.",
    ],
    mensaje: "Hola, quiero administrar las ONU de mi ISP con el ACS de Integra.",
  },
  {
    icon: "pulse",
    sigla: "NOC",
    titulo: "Panel NOC",
    resumen: "Al empezar la jornada ves en una sola pantalla qué está caído.",
    puntos: [
      "Routers, nodos, switches, enlaces punto a punto, AP y OLT, revisados cada minuto.",
      "Si cae un nodo completo sale como nodo, no como diez AP sueltos.",
      "Aviso por WhatsApp cuando se cae un AP, un router o una OLT.",
      "Log de caídas con hora y duración, exportable a Excel como evidencia.",
      "Voltaje de tus nodos solares, con aviso cuando entra en un rango crítico.",
    ],
    mensaje: "Hola, quiero vigilar la red de mi ISP con el Panel NOC de Integra.",
  },
];

const tambien = [
  { icon: "fiber", texto: "OLT Huawei, ZTE, V-SOL, C-Data y TP-Link por consola y SNMP" },
  { icon: "shield", texto: "Túnel WireGuard para ISP sin IP pública (CGNAT)" },
  { icon: "router", texto: "IP de respaldo en cada MikroTik" },
  { icon: "map", texto: "Mapa FTTH, cajas NAP e inventario de fibra" },
  { icon: "globe", texto: "IPv6 de doble pila" },
  { icon: "bolt", texto: "Diagnóstico de red por cliente" },
];

const tecnicos = [
  { icon: "phone", titulo: "App del técnico", texto: "Sus radicados, materiales, fotos, firma del cliente y GPS, desde el celular." },
  { icon: "route", titulo: "Ruta del día ya ordenada", texto: "Empieza por los urgentes y abre Google Maps o Waze con el destino puesto." },
  { icon: "chat", titulo: "La orden le llega por WhatsApp", texto: "Apenas le asignan o le cambian una orden, el técnico recibe el aviso." },
  { icon: "fiber", titulo: "Alta de la ONU en la visita", texto: "El contrato espera el serial: cuando el técnico conecta la ONU, queda lista para autorizar." },
  { icon: "shield", titulo: "Permiso de trabajo en alturas", texto: "Salud, equipos, peligros y firmas en el celular, con aprobación y PDF." },
  { icon: "chart", titulo: "Productividad de técnicos", texto: "Cuántas labores cierra cada uno por día, semana o mes, con tiempo promedio." },
];

export default function Redes() {
  return (
    <section id="redes" className="relative py-16 md:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-ink-900/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeader eyebrow="Expertos en redes" title="Somos expertos en redes:" highlight="antenas, fibra, RADIUS y ACS">
          Integra no es solo facturación. Entra a tu red: encuentra tus antenas y AP, lee su señal, autentica a
          tus clientes por RADIUS, administra tus ONU por ACS y te avisa por WhatsApp cuando algo se cae.
        </SectionHeader>

        {/* Antenas y red inalámbrica */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <EscenaAntenas />
          </Reveal>
          <Reveal delay={100}>
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-mint-500/15 text-mint-300 ring-1 ring-mint-400/30">
                <Icon name="tower" className="h-7 w-7" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">Antenas y red inalámbrica</h3>
                <p className="mt-1 text-sm text-ink-200 sm:text-base">Tus torres, AP y antenas de cliente, con su señal, en la misma plataforma.</p>
              </div>
            </div>
            <ul className="mt-7 space-y-3">
              {antenas.map((p) => (
                <li key={p} className="flex gap-3 text-sm leading-relaxed text-ink-100 sm:text-[15px]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint-500/20 text-mint-300">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-sm leading-relaxed text-ink-200">
              Para leer la señal, Integra solo consulta tus equipos por SNMP con una comunidad de solo lectura.
            </p>
            <div className="mt-7">
              <WaButton mensaje="Hola, tengo una red inalámbrica con antenas y quiero verla en Integra.">Quiero ver mis antenas en Integra</WaButton>
            </div>
          </Reveal>
        </div>

        {/* RADIUS, ACS y NOC */}
        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {pilares.map((x, i) => (
            <Reveal key={x.sigla} delay={i * 90} className="group relative flex flex-col overflow-hidden rounded-3xl border border-mint-300/15 bg-ink-900/70 p-6 transition-all hover:-translate-y-1 hover:border-mint-300/40 sm:p-7">
              <div aria-hidden className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-mint-500/10 blur-3xl transition-opacity group-hover:opacity-100" />
              <div className="relative flex items-center justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint-500/15 text-mint-300 ring-1 ring-mint-400/30 transition-colors group-hover:bg-mint-500 group-hover:text-ink-950">
                  <Icon name={x.icon} className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-mint-400/25 bg-mint-500/10 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-mint-300">{x.sigla}</span>
              </div>
              <h3 className="relative mt-5 font-display text-xl font-semibold text-white sm:text-2xl">{x.titulo}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-ink-200">{x.resumen}</p>
              <ul className="relative mt-5 flex-1 space-y-2.5">
                {x.puntos.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-ink-100">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-mint-400" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="relative mt-6">
                <WaButton variant="ghost" mensaje={x.mensaje} className="w-full">Preguntar por {x.sigla.split(" ")[0]}</WaButton>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Lo demás de la red */}
        <Reveal className="mt-8 flex flex-wrap justify-center gap-2.5">
          {tambien.map((x) => (
            <span key={x.texto} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-ink-100">
              <Icon name={x.icon} className="h-4 w-4 text-mint-400" />
              {x.texto}
            </span>
          ))}
        </Reveal>

        {/* Técnicos */}
        <Reveal className="relative mt-16 overflow-hidden rounded-3xl border border-mint-300/15 bg-gradient-to-br from-ink-900/90 to-ink-950 p-6 sm:p-10">
          <div aria-hidden className="absolute -left-24 bottom-[-30%] h-80 w-80 rounded-full bg-[#2a5bd7]/20 blur-[100px]" />
          <div className="relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-mint-400/25 bg-mint-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-mint-300">
                <span className="h-1.5 w-1.5 rounded-full bg-mint-400" />
                Técnicos
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold leading-tight text-white sm:text-4xl">
                Tus técnicos en campo, <span className="text-gradient-mint">con todo en el celular</span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-200 sm:text-base">
                Desde que se asigna la orden hasta que el cliente firma: cada visita queda con ruta, evidencia y
                tiempos. Y tú ves en el mapa dónde está cada técnico.
              </p>
              <div className="mt-7">
                <WaButton mensaje="Hola, quiero ver cómo trabajan los técnicos de mi ISP con Integra.">Ver la app del técnico</WaButton>
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {tecnicos.map((x) => (
                <li key={x.titulo} className="flex gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-500/15 text-mint-300">
                    <Icon name={x.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{x.titulo}</h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink-200">{x.texto}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
