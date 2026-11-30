import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "entreluz — un rincón para estar",
  description: "Una conversación tranquila con una IA real, con el consumo de tokens a la vista.",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="es">
    <body className="antialiased">{children}</body>
  </html>
);

export default RootLayout;
