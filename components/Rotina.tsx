"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ROTINA } from "@/data/site";
import Reveal from "./Reveal";

export default function Rotina() {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progresso = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="rotina" className="bg-verde py-16 text-creme lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="font-mao text-2xl text-dourado-vivo">ser cachorro é poder ser cachorro</p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Um dia na Golden Key
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-creme/85">
            Não é só brincar o tempo todo: a rotina equilibra liberdade, aprendizado,
            alimentação e descanso — no ritmo de cada pet.
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-12">
          <div className="absolute bottom-2 left-[19px] top-2 w-1 rounded-full bg-creme/15 sm:left-1/2 sm:-translate-x-1/2" aria-hidden />
          <motion.div
            style={{ scaleY: reduzir ? 1 : progresso }}
            className="absolute bottom-2 left-[19px] top-2 w-1 origin-top rounded-full bg-dourado-vivo sm:left-1/2 sm:-translate-x-1/2"
            aria-hidden
          />
          <ol className="space-y-8">
            {ROTINA.map((item, i) => (
              <li key={item.titulo} className={`relative pl-14 sm:w-1/2 sm:pl-0 ${i % 2 ? "sm:ml-auto sm:pl-14" : "sm:pr-14 sm:text-right"}`}>
                <span
                  aria-hidden
                  className={`absolute top-1 grid h-10 w-10 place-items-center rounded-full border-2 border-dourado-vivo bg-verde font-display text-sm font-extrabold text-dourado-vivo ${
                    i % 2 ? "left-0 sm:-left-5" : "left-0 sm:-right-5 sm:left-auto"
                  }`}
                >
                  {i + 1}
                </span>
                <Reveal delay={0.05}>
                  <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-dourado-vivo">{item.hora}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold">{item.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-creme/85">{item.texto}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-14">
          <div className="rounded-[28px] border border-creme/20 bg-white/5 p-6 text-center sm:p-8">
            <p className="font-mao text-3xl text-dourado-vivo">e ainda tem festa!</p>
            <p className="mx-auto mt-2 max-w-2xl text-creme/85">
              Aniversário de aumigo com bolo, balões e look de festa faz parte da casa —
              porque aqui cada pet é parte da família, nos dias de creche e na hospedagem.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
