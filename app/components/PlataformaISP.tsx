"use client";

import { useState } from "react";
import { modulos } from "../lib/modulos";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { EnlacePagina, SectionHeader, WaButton } from "./Ui";

export default function PlataformaISP() {
  const [activo, setActivo] = useState(modulos[0].id);
  const m = modulos.find((x) => x.id === activo) ?? modulos[0];

  return (
    <section id="isp" className="relative py-16 md:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-ink-900/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal className="mb-10 flex justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/marca/integra.png" alt="Integra — Todo tu ISP, en un solo lugar" className="h-28 w-auto sm:h-36" loading="lazy" />
        </Reveal>
        <SectionHeader eyebrow="Software para ISP" title="Una plataforma para" highlight="toda tu operación">
          Doce módulos que cubren desde el router hasta la contabilidad. Todo conectado: lo que pasa en uno se
          refleja en los demás.
        </SectionHeader>

        <Reveal className="mt-14 grid gap-6 lg:grid-cols-[300px_1fr]">
          <div role="tablist" aria-label="Módulos de la plataforma" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {modulos.map((x) => {
              const on = x.id === activo;
              return (
                <button
                  key={x.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActivo(x.id)}
                  className={`flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-all ${
                    on
                      ? "border-mint-400/50 bg-mint-500/10 text-white shadow-glow"
                      : "border-white/[0.07] bg-white/[0.02] text-ink-200 hover:border-white/20 hover:text-white"
                  }`}
                >
                  <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${on ? "bg-mint-500 text-ink-950" : "bg-white/[0.05] text-mint-300"}`}>
                    <Icon name={x.icon} className="h-4 w-4" />
                  </span>
                  {x.nombre}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="relative overflow-hidden rounded-3xl border border-mint-300/15 bg-ink-900/70 p-6 shadow-elevated sm:p-10">
            <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mint-500/10 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint-500/15 text-mint-300 ring-1 ring-mint-400/30">
                  <Icon name={m.icon} className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">{m.nombre}</h3>
                  <p className="mt-1 text-sm text-ink-200 sm:text-base">{m.resumen}</p>
                </div>
              </div>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {m.puntos.map((p) => (
                  <li key={p} className="flex gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-sm leading-relaxed text-ink-100">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint-500/20 text-mint-300">
                      <Icon name="check" className="h-3 w-3" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <WaButton mensaje={`Hola, quiero conocer el módulo de ${m.nombre} de Integra.`} variant="ghost">
                  Preguntar por {m.nombre}
                </WaButton>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="mt-10 flex justify-center">
          <EnlacePagina href="/software-para-isp">Ver los doce módulos del software para ISP</EnlacePagina>
        </div>
      </div>
    </section>
  );
}
