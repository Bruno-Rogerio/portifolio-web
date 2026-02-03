import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Bruno Oliveira | Soluções Web",
  description:
    "Soluções web sob medida: sites institucionais, landing pages e sistemas completos com dashboard, pagamentos, automações e integrações.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Bruno Oliveira | Soluções Web",
    description:
      "Sites e sistemas profissionais para negócios que querem crescer. Performance, automação e integrações.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="min-h-screen bg-bg text-text antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
