import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Flor de Poleo | Restaurante en Tlacolula de Matamoros, Oaxaca - Menú Digital y Pedidos WhatsApp",
  description:
    "Restaurante Flor de Poleo en Tlacolula de Matamoros, Oaxaca. Menú digital con chilaquiles, mole negro, tlayudas, tejate y más. Haz tu pedido por WhatsApp o reserva tu mesa.",
  keywords: [
    "Flor de Poleo", "restaurante Tlacolula", "comida oaxaqueña", "menú digital Oaxaca",
    "pedidos WhatsApp Tlacolula", "mole negro", "tlayuda", "chilaquiles oaxaqueños",
    "tejate", "donde comer en Tlacolula", "restaurante Oaxaca", "comida tradicional oaxaqueña",
  ],
  authors: [{ name: "Flor de Poleo" }],
  openGraph: {
    title: "Flor de Poleo | Restaurante en Tlacolula de Matamoros, Oaxaca",
    description: "Sabores auténticos de los Valles Centrales de Oaxaca. Menú digital, pedidos WhatsApp y reservaciones.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
