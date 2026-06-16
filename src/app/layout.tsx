import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://plotther.com.br"),
  title: {
    default: "Plot Ther | Distribuidor Oficial Mimaki no Ceara e Piaui",
    template: "%s | Plot Ther"
  },
  description:
    "Distribuidor oficial Mimaki no Ceara e Piaui. Equipamentos, tintas, pecas e assistencia tecnica para comunicacao visual e impressao digital.",
  keywords: [
    "plotter",
    "Mimaki",
    "impressoras",
    "assistencia tecnica",
    "tintas",
    "vinil adesivo",
    "comunicacao visual"
  ],
  openGraph: {
    title: "Plot Ther | Distribuidor oficial Mimaki no Ceara e Piaui",
    description:
      "Venda de equipamentos Mimaki, assistencia tecnica especializada, pecas, tintas e consumiveis para operacoes de impressao.",
    type: "website",
    locale: "pt_BR",
    images: ["/images/real/plotther-real-01.jpeg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
