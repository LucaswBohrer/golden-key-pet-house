"use client";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { KeyRound, MessageCircle } from "lucide-react";
import { SERVICOS, WHATS } from "@/data/site";
import Reveal from "./Reveal";

const PORTES = ["Pequeno", "Médio", "Grande"] as const;
const IDADES = ["Filhote", "Adulto", "Idoso"] as const;
const PERIODOS = ["Fim de ano / viagem", "Janeiro", "Rotina semanal", "Só conhecer a casa"] as const;

function Grupo({
  rotulo, opcoes, valor, onChange,
}: {
  rotulo: string; opcoes: readonly string[]; valor: string; onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="font-display text-sm font-bold uppercase tracking-[0.14em] text-creme/70">{rotulo}</legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {opcoes.map((o) => (
          <button
            key={o} type="button" aria-pressed={valor === o} onClick={() => onChange(o)}
            className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              valor === o
                ? "bg-dourado-vivo text-noite shadow-lg shadow-dourado/30"
                : "border border-creme/30 text-creme hover:border-dourado-vivo"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Reserva({
  servico, onServico,
}: {
  servico: string; onServico: (id: string) => void;
}) {
  const reduzir = useReducedMotion();
  const [porte, setPorte] = useState("");
  const [idade, setIdade] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [nomePet, setNomePet] = useState("");
  const [nomeTutor, setNomeTutor] = useState("");

  const servicoNome = SERVICOS.find((s) => s.id === servico)?.nome ?? "Creche-escola";
  const completo = Boolean(porte && idade && periodo);

  const mensagem = useMemo(() => {
    const pet = nomePet.trim() ? ` do ${nomePet.trim()}` : " do meu pet";
    const linhas = [
      `Olá, Golden Key! Quero reservar ${servicoNome.toLowerCase()}${pet}.`,
      porte && `• Porte: ${porte.toLowerCase()}`,
      idade && `• Idade: ${idade.toLowerCase()}`,
      periodo && `• Período: ${periodo.toLowerCase()}`,
      nomeTutor.trim() && `• Meu nome: ${nomeTutor.trim()}`,
      "Podem me passar disponibilidade e próximos passos?",
    ].filter(Boolean);
    return linhas.join("\n");
  }, [servicoNome, porte, idade, periodo, nomePet, nomeTutor]);

  return (
    <section id="reserva" className="bg-noite py-16 text-creme lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="font-mao text-2xl text-dourado-vivo">gira a chave e chama a casa</p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Monte o pedido de reserva
          </h2>
          <p className="mt-4 max-w-xl text-lg text-creme/80">
            Escolha a chave, conte quem é o aumigo e o período. A mensagem chega
            pronta no WhatsApp da Golden Key — sem formulário perdido, sem espera.
          </p>

          <div className="mt-9 space-y-7">
            <Grupo
              rotulo="1 · Qual chave?"
              opcoes={SERVICOS.map((s) => s.nome)}
              valor={servicoNome}
              onChange={(nome) => {
                const s = SERVICOS.find((x) => x.nome === nome);
                if (s) onServico(s.id);
              }}
            />
            <Grupo rotulo="2 · Porte do pet" opcoes={PORTES} valor={porte} onChange={setPorte} />
            <Grupo rotulo="3 · Idade" opcoes={IDADES} valor={idade} onChange={setIdade} />
            <Grupo rotulo="4 · Para quando?" opcoes={PERIODOS} valor={periodo} onChange={setPeriodo} />
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-creme/70">Nome do pet (opcional)</span>
                <input
                  value={nomePet} onChange={(e) => setNomePet(e.target.value)}
                  placeholder="Ex.: Otto"
                  className="mt-2.5 w-full rounded-2xl border border-creme/25 bg-white/5 px-4 py-3 text-creme placeholder:text-creme/40 focus:border-dourado-vivo focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-creme/70">Seu nome (opcional)</span>
                <input
                  value={nomeTutor} onChange={(e) => setNomeTutor(e.target.value)}
                  placeholder="Ex.: Maria"
                  className="mt-2.5 w-full rounded-2xl border border-creme/25 bg-white/5 px-4 py-3 text-creme placeholder:text-creme/40 focus:border-dourado-vivo focus:outline-none"
                />
              </label>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[28px] bg-creme p-6 text-tinta shadow-2xl shadow-black/30 sm:p-7">
            <p className="flex items-center gap-2 font-display font-bold">
              <MessageCircle size={19} className="text-verde" /> Prévia da mensagem
            </p>
            <motion.pre
              key={mensagem}
              initial={reduzir ? false : { opacity: 0.4 }}
              animate={{ opacity: 1 }}
              className="mt-4 whitespace-pre-wrap rounded-2xl rounded-tl-md bg-[#e7f6df] p-4 font-corpo text-[15px] leading-relaxed"
            >
              {mensagem}
            </motion.pre>
            {completo ? (
              <a
                href={`https://wa.me/${WHATS}?text=${encodeURIComponent(mensagem)}`}
                target="_blank" rel="noreferrer"
                className="mt-5 flex items-center justify-center gap-2 rounded-full bg-verde px-6 py-4 font-display font-bold text-creme transition hover:-translate-y-0.5 hover:bg-grama"
              >
                <KeyRound size={19} /> Enviar reserva no WhatsApp
              </a>
            ) : (
              <button
                type="button" disabled
                className="mt-5 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-tinta/15 px-6 py-4 font-display font-bold text-tinta/50"
              >
                <KeyRound size={19} /> Escolha porte, idade e período
              </button>
            )}
            <p className="mt-4 text-center text-[13px] text-tinta/60">
              A casa confirma disponibilidade, valores e próximos passos na conversa.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
