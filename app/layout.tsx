import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import JsonLd from "./components/JsonLd";
import "./globals.css";
import { DESCRIPCION, SITIO, organizacion, sitioWeb } from "./lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

// El título, la canónica y la imagen de cada página salen de `metadatos()` (lib/seo.ts).
export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: "Integra",
  description: DESCRIPCION,
  authors: [{ name: "Integra Colombia S.A.S." }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        {/* Google Tag Manager (GTM-P2B9HJ7B): código entregado por el dueño, tal cual. */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-P2B9HJ7B" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());",
          }}
        />
      </head>
      <body className="bg-ink-950 text-ink-50 font-sans antialiased">
        <JsonLd datos={[organizacion, sitioWeb]} />
        {children}
      </body>
    </html>
  );
}
