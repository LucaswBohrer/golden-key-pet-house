"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Chaveiro from "@/components/Chaveiro";
import Rotina from "@/components/Rotina";
import Confianca from "@/components/Confianca";
import Reserva from "@/components/Reserva";
import FaqFooter from "@/components/FaqFooter";

export default function Page() {
  const [servico, setServico] = useState("hospedagem");
  return (
    <main>
      <Header />
      <Hero />
      <Chaveiro selecionado={servico} onSelecionar={setServico} />
      <Rotina />
      <Confianca />
      <Reserva servico={servico} onServico={setServico} />
      <FaqFooter />
    </main>
  );
}
