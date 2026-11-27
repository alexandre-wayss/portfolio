import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alexandre-wayss.vercel.app"),
  title: "Alexandre Wayss — Desenvolvedor · Web, macOS & Android",
  description:
    "Portfólio de Alexandre Wayss — Estudante de Ciência da Computação (UNIJUÍ) e técnico pelo CTISM/UFSM. Apps nativos para macOS e Android e aplicações web em React.",
  openGraph: {
    title: "Alexandre Wayss — Desenvolvedor · Web, macOS & Android",
    description:
      "Produtos reais de ponta a ponta: interfaces web, apps nativos para macOS e Android, testes automatizados e releases públicos.",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Alexandre Wayss — Portfólio de Desenvolvimento",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alexandre Wayss — Desenvolvedor · Web, macOS & Android",
    description:
      "Produtos reais de ponta a ponta: masterSync, Brisa, masterStudy e Appetit.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink antialiased selection:bg-accent/25 selection:text-ink">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
