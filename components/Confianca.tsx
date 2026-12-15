"use client";
import { Camera, HeartHandshake, Leaf, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";

const ITENS = [
  {
    icone: HeartHandshake,
    titulo: "Adaptação sem pressa",
    texto: "Cada pet tem seu tempo para se sentir seguro e confiante. Acompanhamos o processo até ele conhecer os aumigos, explorar os espaços e criar vínculos.",
  },
  {
    icone: Leaf,
    titulo: "Natureza e espaço de verdade",
    texto: "Ambiente amplo e acolhedor para correr, explorar e descansar, com sombra, liberdade e supervisão — bem-estar físico e mental.",
  },
  {
    icone: ShieldCheck,
    titulo: "Equilíbrio, não só obediência",
    texto: "Autocontrole, limites e convivência: o trabalho é para o pet ter mais tranquilidade dentro e fora de casa, respeitando o tempo dele.",
  },
  {
    icone: Camera,
    titulo: "Você acompanha de perto",
    texto: "Na hospedagem, atualizações para acompanhar as férias do seu aumigo e viajar com tranquilidade, sabendo que ele está em boas mãos.",
  },
] as const;

const AUMIGOS = [
  ["Olivia", "golden que contagiou a casa com energia e doçura"],
  ["Otto", "ganhou confiança e hoje se relaciona com segurança e alegria"],
  ["Fred", "adaptação acompanhada no ritmo dele"],
  ["Pitico", "aniversário com os aumigos quatro patas"],
] as const;

export default function Confianca() {
  return (
    <section id="confianca" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <Reveal>
        <p className="font-mao text-2xl text-verde">confiança se constrói dia após dia</p>
        <h2 className="mt-2 max-w-2xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Como estar em casa, mesmo longe de casa
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {ITENS.map((item, i) => (
          <Reveal key={item.titulo} delay={i * 0.06}>
            <article className="h-full rounded-[24px] border border-dourado/35 bg-white/70 p-6 transition hover:-translate-y-1 hover:border-dourado hover:shadow-lg hover:shadow-dourado/15">
              <item.icone size={28} className="text-verde" />
              <h3 className="mt-4 font-display text-xl font-bold">{item.titulo}</h3>
              <p className="mt-2 leading-relaxed text-tinta/75">{item.texto}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12">
        <h3 className="font-display text-2xl font-bold">Quem já tem a chave da casa</h3>
        <p className="mt-2 text-tinta/70">Aumigos reais da rotina da Golden Key:</p>
      </Reveal>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {AUMIGOS.map(([nome, texto], i) => (
          <Reveal key={nome} delay={i * 0.06}>
            <figure className="h-full rounded-[24px] bg-areia/80 p-5">
              <span className="font-mao text-3xl leading-none text-dourado">{nome}</span>
              <figcaption className="mt-2 text-[15px] leading-relaxed text-tinta/75">{texto}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {["Foto da turma no pátio", "Foto da hora do descanso", "Foto de aniversário na casa"].map((rotulo) => (
            <div key={rotulo} className="grid aspect-[4/3] place-items-center rounded-[24px] border-2 border-dashed border-dourado/50 bg-white/40 p-6 text-center">
              <p className="font-mao text-2xl text-noite/60">{rotulo}<span className="block font-corpo text-[13px] font-medium">com autorização da casa</span></p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
