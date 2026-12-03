import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CadernoSearch } from "@/components/CadernoControls";
import { Providers } from "@/components/Providers";
import { siteTitle } from "@/content/data";
import "./caderno.css";

const rethink = localFont({
  src: "./fonts/rethink-sans.woff2",
  weight: "400 700",
  variable: "--font-caderno",
  display: "swap",
});

// Restore theme before paint. Explicit preview-style URLs can also set theme and language.
const preferenceScript = `try{var q=new URLSearchParams(location.search),t=q.get("tone"),l=q.get("lang"),s=window.localStorage;if(t==="paper"||t==="late")s.setItem("portfolio-theme",t);if(l==="pt"||l==="en")s.setItem("portfolio-locale",l);if(s.getItem("portfolio-theme")==="late")document.documentElement.dataset.theme="late"}catch(e){}`;

const description =
  "Portfólio de Alexandre Wayss, estudante de Ciência da Computação na UNIJUÍ. Apps nativos para macOS e Android e aplicações web, do esboço ao release público.";

export const metadata: Metadata = {
  metadataBase: new URL("https://alexandre-wayss.vercel.app"),
  title: siteTitle.pt,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: siteTitle.pt,
    description:
      "masterSync, Brisa, masterStudy e Appetit: produtos reais com telas capturadas, releases públicos e testes automatizados.",
    type: "website",
    locale: "pt_BR",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Alexandre Wayss, portfólio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle.pt,
    description: "masterSync, Brisa, masterStudy e Appetit.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#11100e" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={rethink.variable}
      data-theme="paper"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferenceScript }} />
      </head>
      <body>
        <Providers>
          {children}
          <CadernoSearch />
        </Providers>
      </body>
    </html>
  );
}
