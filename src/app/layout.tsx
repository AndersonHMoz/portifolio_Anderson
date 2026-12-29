
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const siteUrl = "https://www.codemoz.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Anderson Moz | Desenvolvedor Full Stack",
    template: "%s | Anderson Moz",
  },

  description:
    "Portfólio profissional de Anderson Moz. Desenvolvedor Full Stack com foco em PHP, Next.js, React, TypeScript, Node.js e PostgreSQL. Tecnologia aplicada a problemas reais.",

  applicationName: "Anderson Moz — Portfolio",

  authors: [{ name: "Anderson Moz" }],
  creator: "Anderson Moz",
  publisher: "Anderson Moz",

  keywords: [
    "Anderson Moz",
    "Code Moz",
    "Desenvolvedor Full Stack",
    "Desenvolvedor Next.js",
    "Desenvolvedor PHP",
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Desenvolvimento Web",
    "Desenvolvimento de Sistemas",
    "Maringá",
    "Paraná",
  ],

  alternates: {
    canonical: "/",
    languages: {
      "pt-BR": "/",
    },
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Anderson Moz",
    title: "Anderson Moz | Desenvolvedor Full Stack",
    description:
      "Desenvolvimento web, aplicações e sistemas de negócio com PHP, Next.js, React e TypeScript.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Anderson Moz | Desenvolvedor Full Stack",
    description:
      "PHP, Next.js, React e TypeScript. Desenvolvimento de aplicações e soluções de software.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080914",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${sora.variable} ${plexSans.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
