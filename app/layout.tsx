import type { Metadata } from "next";
import { Sora, Instrument_Sans, Caveat } from "next/font/google";
import Watermark from "@/components/Watermark";
import { LOGO } from "@/data/logo";
import "./globals.css";

// Fontes variáveis SEM lista de weights: declarar weights específicos quebra
// o build do Turbopack na Vercel (lição Arpejo).
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Golden Key Pet House — creche-escola e hospedagem pet em Novo Hamburgo/RS",
  description:
    "Creche-escola, hospedagem, adestramento e táxi dog na Vila Nova, em Novo Hamburgo. Liberdade, diversão e cuidado: aqui seu pet é da família e nunca fica sozinho. Agende sua visita pelo WhatsApp.",
  icons: { icon: LOGO },
  authors: [{ name: "Lucas Bohrer" }],
  creator: "Lucas Bohrer",
  other: {
    copyright:
      "© 2026 Lucas Bohrer — esboço conceito, uso comercial somente mediante contrato",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${instrument.variable} ${caveat.variable}`}>
      <body>
        {children}
        <Watermark />
      </body>
    </html>
  );
}
