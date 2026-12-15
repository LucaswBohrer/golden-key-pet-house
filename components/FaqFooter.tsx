"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, MapPin, MessageCircle } from "lucide-react";
import { LOGO } from "@/data/logo";
import { ENDERECO, FAQ, WHATS, WHATS_LABEL } from "@/data/site";
import Reveal from "./Reveal";

export default function FaqFooter() {
  const [aberta, setAberta] = useState(0);
  const reduzir = useReducedMotion();
  return (
    <>
      <section id="perguntas" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="text-center font-mao text-2xl text-verde">antes de girar a chave</p>
          <h2 className="mt-2 text-center font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Perguntas de tutor
          </h2>
        </Reveal>
        <div className="mt-10 space-y-3">
          {FAQ.map((item, i) => {
            const abertaAgora = aberta === i;
            return (
              <Reveal key={item.p} delay={i * 0.04}>
                <div className={`overflow-hidden rounded-[22px] border transition ${abertaAgora ? "border-verde bg-verde text-creme" : "border-dourado/40 bg-white/70"}`}>
                  <button
                    type="button" aria-expanded={abertaAgora}
                    onClick={() => setAberta(abertaAgora ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display font-bold sm:px-6"
                  >
                    {item.p}
                    <ChevronDown size={20} className={`shrink-0 transition-transform ${abertaAgora ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {abertaAgora && (
                      <motion.div
                        initial={reduzir ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduzir ? undefined : { height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 leading-relaxed text-creme/90 sm:px-6">{item.r}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <footer className="relative overflow-hidden bg-noite text-creme">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO} alt="Logo Golden Key Pet House" className="h-16 w-16 rounded-full object-cover ring-2 ring-dourado-vivo/60" />
              <div>
                <p className="font-display text-2xl font-extrabold">Golden Key Pet House</p>
                <p className="font-mao text-2xl leading-tight text-dourado-vivo">aqui seu pet é da família</p>
              </div>
            </div>
            <div className="space-y-2 text-creme/85">
              <p className="flex items-center gap-2"><MapPin size={17} className="text-dourado-vivo" /> {ENDERECO}</p>
              <a
                href={`https://wa.me/${WHATS}`}
                target="_blank" rel="noreferrer"
                className="flex items-center gap-2 font-semibold text-creme hover:text-dourado-vivo"
              >
                <MessageCircle size={17} className="text-dourado-vivo" /> WhatsApp {WHATS_LABEL}
              </a>
              <p className="text-sm text-creme/60">Horários e vagas: confirmar no WhatsApp · Dezembro com hospedagem 24h</p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-creme/15 pt-6 text-[13px] text-creme/55">
            <p>Golden Key Pet House — creche-escola e hospedagem pet · Vila Nova, Novo Hamburgo/RS</p>
            <p className="rounded-full border border-creme/25 px-3 py-1 font-semibold">
              Esboço conceito · Lucas Bohrer
            </p>
          </div>
        </div>
        <p aria-hidden className="pointer-events-none select-none text-center font-display text-[18vw] font-extrabold leading-[0.72] text-creme/[0.045]">
          GOLDEN
        </p>
      </footer>
    </>
  );
}
