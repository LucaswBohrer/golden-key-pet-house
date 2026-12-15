"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { KeyRound, Menu, X } from "lucide-react";
import { LOGO } from "@/data/logo";
import { WHATS } from "@/data/site";

const LINKS = [
  ["Chaveiro", "#servicos"],
  ["Um dia aqui", "#rotina"],
  ["Confiança", "#confianca"],
  ["Reserva", "#reserva"],
  ["Perguntas", "#perguntas"],
] as const;

export default function Header() {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-dourado/25 bg-creme/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#inicio" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="Logo Golden Key Pet House" className="h-11 w-11 rounded-full object-cover ring-2 ring-dourado/50" />
          <span className="font-display leading-none">
            <span className="block text-[15px] font-bold tracking-tight">Golden Key</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-verde">Pet House · NH</span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {LINKS.map(([rotulo, href]) => (
            <a key={href} href={href} className="transition hover:text-verde">{rotulo}</a>
          ))}
          <a
            href={`https://wa.me/${WHATS}?text=${encodeURIComponent("Olá, Golden Key! Quero agendar uma visita para conhecer a casa.")}`}
            target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-verde px-4 py-2 font-semibold text-creme transition hover:bg-grama"
          >
            <KeyRound size={16} /> Agendar visita
          </a>
        </nav>
        <button
          type="button" aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-full border border-dourado/40 md:hidden"
        >
          {aberto ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {aberto && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-dourado/20 bg-creme md:hidden"
          >
            <div className="space-y-1 px-4 py-3">
              {LINKS.map(([rotulo, href]) => (
                <a key={href} href={href} onClick={() => setAberto(false)}
                   className="block rounded-xl px-3 py-2.5 font-display font-semibold hover:bg-areia">
                  {rotulo}
                </a>
              ))}
              <a href="#reserva" onClick={() => setAberto(false)}
                 className="mt-2 block rounded-full bg-verde px-4 py-3 text-center font-semibold text-creme">
                Agendar visita
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
