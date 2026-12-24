import Icon from "./Icon";

// Ilustraciones de las páginas de producto. Todos los nombres y valores son de ejemplo.

function Marco({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div className="relative">
      <div aria-hidden className="absolute -inset-6 rounded-full bg-mint-500/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-3xl border border-mint-300/20 bg-ink-900/90 shadow-elevated">
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mint-300">{titulo}</span>
          <span className="text-[10px] uppercase tracking-[0.14em] text-ink-300">Datos de ejemplo</span>
        </div>
        {children}
      </div>
    </div>
  );
}

const chats = [
  { nombre: "Carlos R.", texto: "Llevo dos días sin internet", asesor: "Laura", color: "bg-red-400", estado: "Molesto" },
  { nombre: "María G.", texto: "Ya envié el comprobante", asesor: "IA", color: "bg-mint-500", estado: "Tranquilo" },
  { nombre: "Tienda La 14", texto: "¿Puedo subir de plan?", asesor: "Andrés", color: "bg-mint-500", estado: "Tranquilo" },
  { nombre: "Jorge P.", texto: "¿A qué hora viene el técnico?", asesor: "Laura", color: "bg-amber-300", estado: "Impaciente" },
];

/** Bandeja compartida del CRM con el semáforo de cada conversación. */
export function EscenaBandeja() {
  return (
    <Marco titulo="Bandeja del equipo">
      <ul className="divide-y divide-white/[0.06]">
        {chats.map((c) => (
          <li key={c.nombre} className="flex items-center gap-4 px-5 py-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.07] text-sm font-semibold text-white">{c.nombre[0]}</span>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-white">{c.nombre}</div>
              <div className="truncate text-[13px] text-ink-200">{c.texto}</div>
            </div>
            <div className="shrink-0 text-right">
              <div className="flex items-center justify-end gap-1.5 text-[11px] text-ink-200"><span className={`h-2 w-2 rounded-full ${c.color}`} />{c.estado}</div>
              <div className="mt-1 text-[11px] text-mint-300">{c.asesor === "IA" ? "Atiende la IA" : `Asesor: ${c.asesor}`}</div>
            </div>
          </li>
        ))}
      </ul>
    </Marco>
  );
}

const facturas = [
  { n: "FV-10482", valor: "$65.000", estado: "Sincronizada", clase: "bg-mint-500/15 text-mint-300" },
  { n: "FV-10483", valor: "$82.000", estado: "Sincronizada", clase: "bg-mint-500/15 text-mint-300" },
  { n: "FV-10484", valor: "$65.000", estado: "Difiere", clase: "bg-amber-300/15 text-amber-300" },
  { n: "FV-10485", valor: "$95.000", estado: "Falta", clase: "bg-red-400/15 text-red-300" },
];

/** Auditoría mensual de la pasarela contra la facturación. */
export function EscenaAuditoria() {
  return (
    <Marco titulo="Auditoría · Grupo de corte 5">
      <ul className="divide-y divide-white/[0.06]">
        {facturas.map((f) => (
          <li key={f.n} className="flex items-center justify-between gap-3 px-5 py-4 text-sm">
            <span className="font-semibold text-white">{f.n}</span>
            <span className="text-ink-200">{f.valor}</span>
            <span className={`w-28 rounded-full px-3 py-1 text-center text-xs font-semibold ${f.clase}`}>{f.estado}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-center gap-2 border-t border-white/[0.06] bg-mint-500/10 px-5 py-4 text-sm font-semibold text-mint-300">
        <Icon name="refresh" className="h-4 w-4" /> Reenviar las 2 pendientes
      </div>
    </Marco>
  );
}

/** Página web de un ISP inventado, dentro de un navegador. */
export function EscenaWeb() {
  return (
    <div className="relative">
      <div aria-hidden className="absolute -inset-6 rounded-full bg-mint-500/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white text-slate-900 shadow-elevated">
        <div className="flex items-center gap-1.5 bg-slate-200 px-4 py-2.5">
          {["bg-red-400", "bg-amber-400", "bg-green-500"].map((c) => <span key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />)}
          <span className="ml-3 flex-1 rounded-md bg-white px-3 py-1 text-[11px] text-slate-600">tu-empresa.com</span>
        </div>
        <div className="bg-gradient-to-br from-[#123a9c] to-[#0a1f5c] px-6 py-8 text-white sm:px-8">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 font-semibold"><Icon name="wifi" className="h-4 w-4" /> Tu ISP</span>
            <span className="rounded-full bg-white px-3 py-1.5 font-semibold text-[#123a9c]">Pagar mi factura</span>
          </div>
          <div className="mt-7 font-display text-2xl font-semibold sm:text-3xl">Internet de fibra para tu hogar</div>
          <div className="mt-5 flex items-center gap-2 rounded-xl bg-white p-1.5 text-xs text-slate-600">
            <Icon name="map" className="ml-2 h-4 w-4 shrink-0" />
            <span className="min-w-0 flex-1 truncate">Calle 10 # 20-30</span>
            <span className="shrink-0 rounded-lg bg-green-700 px-3 py-2 font-semibold text-white">¿Llega a mi dirección?</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5 bg-slate-50 p-4 sm:gap-3 sm:p-6">
          {["100", "300", "500"].map((v, i) => (
            <div key={v} className={`rounded-xl border bg-white p-3 text-center ${i === 1 ? "border-[#123a9c] shadow-lg" : "border-slate-200"}`}>
              <div className="font-display text-xl font-semibold sm:text-2xl">{v}</div>
              <div className="text-[11px] text-slate-600">Mbps</div>
              <div className="mt-3 rounded-md bg-[#123a9c] py-1.5 text-[11px] font-semibold text-white">Lo quiero</div>
            </div>
          ))}
        </div>
      </div>
      <p className="relative mt-3 text-center text-xs text-ink-300">Diseño de ejemplo</p>
    </div>
  );
}
