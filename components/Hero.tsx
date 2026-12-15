"use client";
import { motion, useReducedMotion } from "motion/react";
import { CalendarHeart, MapPin, PawPrint } from "lucide-react";
import { LOGO } from "@/data/logo";
import { ENDERECO } from "@/data/site";

function ChaveDourada() {
  return (
    <svg viewBox="0 0 200 340" className="h-full w-full drop-shadow-[0_18px_28px_rgba(71,58,24,0.28)]" role="img" aria-label="Chave dourada da Golden Key">
      <defs>
        <linearGradient id="ouro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E8CF8A" />
          <stop offset="45%" stopColor="#CFAA4F" />
          <stop offset="100%" stopColor="#9A7B2D" />
        </linearGradient>
      </defs>
      {/* argola do chaveiro */}
      <circle cx="100" cy="34" r="26" fill="none" stroke="#8a8f98" strokeWidth="7" />
      {/* cabeça da chave: casinha com patinha, como no logo */}
      <path d="M100 62 L158 112 V168 H42 V112 Z" fill="none" stroke="url(#ouro)" strokeWidth="15" strokeLinejoin="round" />
      <g fill="#473A18">
        <ellipse cx="100" cy="140" rx="17" ry="13" />
        <circle cx="76" cy="122" r="7.5" />
        <circle cx="92" cy="112" r="7.5" />
        <circle cx="109" cy="112" r="7.5" />
        <circle cx="125" cy="122" r="7.5" />
      </g>
      {/* haste e dentes */}
      <rect x="91" y="168" width="18" height="118" rx="9" fill="url(#ouro)" />
      <rect x="109" y="238" width="38" height="17" rx="8" fill="url(#ouro)" />
      <rect x="109" y="268" width="28" height="17" rx="8" fill="url(#ouro)" />
    </svg>
  );
}

const FATOS = [
  ["Creche-escola", "liberdade, diversão e cuidado"],
  ["Hospedagem", "dezembro com 24h"],
  ["Adestramento", "grupo e individual"],
  ["Táxi Dog", "busca e leva"],
] as const;

export default function Hero() {
  const reduzir = useReducedMotion();
  return (
    <section id="inicio" className="argolas relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24 lg:pt-20">
        <div>
          <motion.p
            initial={reduzir ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-dourado/50 bg-white/60 px-4 py-1.5 text-[13px] font-semibold text-noite"
          >
            <CalendarHeart size={15} className="text-verde" />
            Fim de ano: creche normal e hospedagem 24h em dezembro
          </motion.p>
          <motion.h1
            initial={reduzir ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
            className="mt-6 font-display text-[42px] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[68px]"
          >
            Seu pet <span className="text-verde">nunca</span> fica{" "}
            <span className="relative inline-block text-dourado">
              sozinho.
              <svg viewBox="0 0 220 14" className="absolute -bottom-2 left-0 w-full" aria-hidden>
                <path d="M4 10 C 60 2, 160 2, 216 8" fill="none" stroke="#3E7C43" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>
          <motion.p
            initial={reduzir ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-tinta/80"
          >
            Creche-escola e hospedagem na Vila Nova, em Novo Hamburgo: espaço amplo com
            natureza, socialização, aprendizado e descanso na medida — aqui, seu pet é da família.
          </motion.p>
          <motion.div
            initial={reduzir ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href="#reserva" className="rounded-full bg-verde px-6 py-3.5 font-display font-bold text-creme shadow-lg shadow-verde/25 transition hover:-translate-y-0.5 hover:bg-grama">
              Reservar pelo WhatsApp
            </a>
            <a href="#servicos" className="rounded-full border-2 border-dourado/60 bg-white/50 px-6 py-3 font-display font-bold text-noite transition hover:border-dourado">
              Abrir o chaveiro
            </a>
          </motion.div>
          <p className="mt-6 flex items-center gap-2 text-sm font-medium text-tinta/70">
            <MapPin size={16} className="text-verde" /> {ENDERECO}
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-dourado/30 pt-7 sm:grid-cols-4">
            {FATOS.map(([titulo, sub]) => (
              <div key={titulo}>
                <dt className="font-display text-[15px] font-bold">{titulo}</dt>
                <dd className="mt-0.5 text-[13px] leading-snug text-tinta/65">{sub}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="balanca mx-auto h-[380px] w-[224px] sm:h-[440px] sm:w-[260px]">
            <ChaveDourada />
          </div>
          <motion.figure
            initial={reduzir ? false : { opacity: 0, rotate: -8, y: 16 }}
            animate={{ opacity: 1, rotate: -4, y: 0 }} transition={{ delay: 0.35 }}
            className="absolute -bottom-4 -left-2 w-36 rounded-2xl bg-white p-2.5 shadow-xl shadow-noite/15 sm:-left-8 sm:w-44"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="Logo real da Golden Key Pet House" className="aspect-square w-full rounded-xl object-cover" />
            <figcaption className="flex items-center gap-1.5 px-1 pb-1 pt-2 font-mao text-xl leading-none text-noite">
              <PawPrint size={15} className="text-dourado" /> a chave da casa
            </figcaption>
          </motion.figure>
          <p className="absolute -right-1 top-16 rotate-6 font-mao text-2xl text-verde sm:right-2">
            liberdade, diversão
            <span className="block text-right">e cuidado 💛</span>
          </p>
        </div>
      </div>
      <div className="trilha mx-auto max-w-6xl opacity-70" aria-hidden />
    </section>
  );
}
