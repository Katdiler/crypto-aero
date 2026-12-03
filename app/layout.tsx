import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CryptoAero · Analizador de Criptomonedas",
  description:
    "Análisis de criptomonedas con estética Frutiger Aero. Ligero, rápido y cristalino.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7ec8e3",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="font-aero">{children}</body>
    </html>
  );
}
