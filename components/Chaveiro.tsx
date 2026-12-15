"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, KeyRound } from "lucide-react";
import { SERVICOS } from "@/data/site";
import Reveal from "./Reveal";

const GIROS = [-7, 5, -4, 8];

export default function Chaveiro({
  selecionado,
  onSelecionar,
}: {
  selecionado: string;
  onSelecionar: (id: string) => void;
}) {
  const reduzir = useReducedMotion();
  const atual = SERVICOS.find((s) => s.id === selecionado) ?? SERVICOS[0];
  return (
    <section id="servicos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <Reveal>
        <p className="font-mao text-2xl text-verde">pendurado na porta, esperando você</p>
        <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Quatro chaves, uma casa só
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-tinta/75">
          Escolha uma chave do chaveiro para abrir o serviço — ela já fica separada
          para o seu pedido de reserva.
        </p>
      </Reveal>

      {/* argola */}
      <div className="relative mt-12">
        <div className="mx-auto h-3 max-w-3xl rounded-full bg-gradient-to-r from-transparent via-dourado/70 to-transparent" aria-hidden />
        <div className="mt-0 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {SERVICOS.map((s, i) => {
            const ativa = s.id === selecionado;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelecionar(s.id)}
                aria-pressed={ativa}
                className="group text-left"
              >
                <motion.div
                  animate={reduzir ? undefined : { rotate: ativa ? 0 : GIROS[i], y: ativa ? 10 : 0 }}
                  whileHover={reduzir ? undefined : { rotate: 0, y: 6 }}
                  transition={{ type: "spring", stiffness: 160, damping: 14 }}
                  style={{ transformOrigin: "50% 0%" }}
                  className={`relative rounded-b-[28px] rounded-t-xl border-2 px-4 pb-6 pt-8 transition-colors sm:px-5 ${
                    ativa
                      ? "border-verde bg-verde text-creme shadow-xl shadow-verde/25"
                      : "border-dourado/45 bg-white/70 hover:border-dourado"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full border-[5px] ${
                      ativa ? "border-dourado-vivo bg-creme" : "border-dourado/70 bg-creme"
                    }`}
                  />
                  <KeyRound size={26} className={ativa ? "text-dourado-vivo" : "text-dourado"} />
                  <span className="mt-3 block font-display text-lg font-bold leading-tight sm:text-xl">{s.nome}</span>
                  <span className={`mt-1.5 block text-[13px] leading-snug ${ativa ? "text-creme/85" : "text-tinta/65"}`}>
                    {s.curto}
                  </span>
                </motion.div>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={atual.id}
          initial={reduzir ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduzir ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="mt-8 grid gap-6 rounded-[28px] border border-dourado/35 bg-areia/70 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div>
            <h3 className="font-display text-2xl font-bold">{atual.nome}</h3>
            <p className="mt-3 leading-relaxed text-tinta/80">{atual.detalhe}</p>
            <a href="#reserva" className="mt-5 inline-flex items-center gap-2 font-display font-bold text-verde hover:text-grama">
              Quero {atual.nome.toLowerCase()} <ArrowRight size={18} />
            </a>
          </div>
          <ul className="space-y-2.5 self-center">
            {atual.pontos.map((p) => (
              <li key={p} className="flex items-start gap-2.5 rounded-2xl bg-white/70 px-4 py-3 font-medium">
                <Check size={18} className="mt-0.5 shrink-0 text-verde" /> {p}
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
