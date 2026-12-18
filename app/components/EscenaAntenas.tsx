/**
 * Torre con su AP y tres antenas de cliente enlazadas, con la señal de cada una.
 * Ilustra lo que Integra lee de la red inalámbrica. Los valores son de ejemplo.
 */
const TORRE = { x: 120, base: 372, tope: 84 };

const clientes = [
  { x: 440, y: 118, senal: "−58 dBm", nota: "CCQ 97 %", ok: true, dur: "3.2s" },
  { x: 488, y: 226, senal: "−63 dBm", nota: "CCQ 94 %", ok: true, dur: "4.1s" },
  { x: 418, y: 330, senal: "−79 dBm", nota: "Revisar alineación", ok: false, dur: "5s" },
];

export default function EscenaAntenas() {
  const ancho = 26;
  return (
    <div className="relative overflow-hidden rounded-3xl border border-mint-300/15 bg-ink-900/70 shadow-elevated">
      <div aria-hidden className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-mint-500/15 blur-3xl" />
      <div className="relative flex items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-3">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-mint-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-pulseRing rounded-full bg-mint-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-mint-400" />
          </span>
          Red inalámbrica en vivo
        </div>
        <span className="text-[10px] uppercase tracking-[0.14em] text-ink-300">Datos de ejemplo</span>
      </div>

      <svg viewBox="0 0 560 420" className="relative block h-auto w-full" role="img" aria-label="Una torre con su AP enlazada con tres antenas de clientes; cada enlace muestra su señal">
        <defs>
          <pattern id="rejilla-antenas" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M36 0H0V36" fill="none" stroke="#98d96f" strokeOpacity="0.07" strokeWidth="0.6" />
          </pattern>
          <radialGradient id="halo-torre" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7acc4a" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7acc4a" stopOpacity="0" />
          </radialGradient>
          {clientes.map((c, i) => (
            <path key={i} id={`enlace-antena-${i}`} d={`M${TORRE.x} ${TORRE.tope + 8} L${c.x - 16} ${c.y}`} />
          ))}
        </defs>

        <rect width="560" height="420" fill="url(#rejilla-antenas)" />
        <circle cx={TORRE.x} cy={TORRE.tope + 8} r="95" fill="url(#halo-torre)" />
        <line x1="0" y1={TORRE.base} x2="560" y2={TORRE.base} stroke="#7acc4a" strokeOpacity="0.3" />

        {/* Ondas del AP hacia los clientes */}
        {[46, 78, 110].map((r, i) => (
          <path
            key={r}
            d={`M${TORRE.x + r * 0.72} ${TORRE.tope + 8 - r * 0.7} A${r} ${r} 0 0 1 ${TORRE.x + r * 0.72} ${TORRE.tope + 8 + r * 0.7}`}
            fill="none" stroke="#7acc4a" strokeWidth="1.6" strokeLinecap="round"
          >
            <animate attributeName="opacity" values="0.1;0.75;0.1" dur="2.4s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
          </path>
        ))}

        {/* Enlaces con datos que viajan */}
        {clientes.map((c, i) => (
          <g key={i}>
            <use href={`#enlace-antena-${i}`} fill="none" stroke={c.ok ? "#7acc4a" : "#f5b84a"} strokeOpacity="0.55" strokeWidth="1.3" strokeDasharray="4 7" className="flujo" />
            <circle r="3.5" fill={c.ok ? "#b9e6a0" : "#f5b84a"} className="paquete">
              <animateMotion dur={c.dur} repeatCount="indefinite">
                <mpath href={`#enlace-antena-${i}`} />
              </animateMotion>
            </circle>
          </g>
        ))}

        {/* Torre */}
        <g>
          <line x1={TORRE.x - ancho} y1={TORRE.base} x2={TORRE.x - 5} y2={TORRE.tope} stroke="#dde3f0" strokeOpacity="0.7" strokeWidth="1.4" />
          <line x1={TORRE.x + ancho} y1={TORRE.base} x2={TORRE.x + 5} y2={TORRE.tope} stroke="#dde3f0" strokeOpacity="0.7" strokeWidth="1.4" />
          {Array.from({ length: 8 }).map((_, k) => {
            const t0 = k / 8;
            const t1 = (k + 1) / 8;
            const y0 = TORRE.base - (TORRE.base - TORRE.tope) * t0;
            const y1 = TORRE.base - (TORRE.base - TORRE.tope) * t1;
            const w0 = ancho - (ancho - 5) * t0;
            const w1 = ancho - (ancho - 5) * t1;
            return (
              <g key={k} stroke="#8693c0" strokeOpacity="0.55" strokeWidth="0.9">
                <line x1={TORRE.x - w0} y1={y0} x2={TORRE.x + w1} y2={y1} />
                <line x1={TORRE.x + w0} y1={y0} x2={TORRE.x - w1} y2={y1} />
                <line x1={TORRE.x - w1} y1={y1} x2={TORRE.x + w1} y2={y1} stroke="#b8c2dc" />
              </g>
            );
          })}
          {/* Paneles sectoriales */}
          <rect x={TORRE.x + 7} y={TORRE.tope - 6} width="9" height="34" rx="3" fill="#0c1c4a" stroke="#98d96f" strokeWidth="1.3" />
          <rect x={TORRE.x - 16} y={TORRE.tope - 6} width="9" height="34" rx="3" fill="#0c1c4a" stroke="#98d96f" strokeOpacity="0.6" strokeWidth="1.3" />
          <line x1={TORRE.x} y1={TORRE.tope} x2={TORRE.x} y2={TORRE.tope - 26} stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.4" />
          <circle cx={TORRE.x} cy={TORRE.tope - 28} r="3.5" fill="#7acc4a">
            <animate attributeName="opacity" values="0.35;1;0.35" dur="1.8s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Antenas de los clientes: casa con su CPE */}
        {clientes.map((c, i) => (
          <g key={i} transform={`translate(${c.x} ${c.y})`}>
            <path d="M-2 18V2l14-11 14 11v16z" fill="#06143f" stroke="#8693c0" strokeOpacity="0.7" strokeWidth="1.2" strokeLinejoin="round" />
            <rect x="8" y="8" width="8" height="10" fill="#18234b" stroke="#8693c0" strokeOpacity="0.5" strokeWidth="0.8" />
            <line x1="-9" y1="-18" x2="-9" y2="6" stroke="#dde3f0" strokeOpacity="0.8" strokeWidth="1.3" />
            <rect x="-21" y="-24" width="10" height="14" rx="3" fill="#0c1c4a" stroke={c.ok ? "#98d96f" : "#f5b84a"} strokeWidth="1.4" />
            <circle cx="-16" cy="-17" r="1.8" fill={c.ok ? "#7acc4a" : "#f5b84a"}>
              <animate attributeName="opacity" values="0.4;1;0.4" dur={`${1.6 + i * 0.3}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
      </svg>

      {/* Etiquetas sobre la escena, en % del cuadro para que sigan al SVG */}
      <div className="pointer-events-none absolute inset-0 top-[41px]">
        <div className="absolute left-[4%] top-[80%] rounded-xl border border-mint-300/25 bg-ink-950/85 px-3 py-2 backdrop-blur-md">
          <div className="text-[11px] font-semibold text-white sm:text-xs">AP Sector Norte</div>
          <div className="text-[10px] text-ink-300 sm:text-[11px]">34 clientes · disponibilidad 99,8 %</div>
        </div>
        {clientes.map((c, i) => (
          <div
            key={i}
            className={`absolute -translate-x-full rounded-lg border px-2 py-1 backdrop-blur-md ${c.ok ? "border-mint-300/30 bg-ink-950/85" : "border-amber-300/40 bg-amber-500/10"}`}
            style={{ left: `${((c.x - 30) / 560) * 100}%`, top: `${((c.y - 6) / 420) * 100}%` }}
          >
            <div className={`text-[11px] font-semibold sm:text-xs ${c.ok ? "text-mint-300" : "text-amber-300"}`}>{c.senal}</div>
            <div className="hidden text-[10px] text-ink-200 sm:block">{c.nota}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
