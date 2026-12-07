import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://soytungurahua.org"),
  title: "Soy Tungurahua.org — Conocimiento, memoria y territorio",
  description: "Plataforma independiente de investigación y divulgación de conocimiento sobre Tungurahua, Ecuador.",
  alternates: {
    canonical: "https://soytungurahua.org/",
  },
  openGraph: {
    title: "Soy Tungurahua.org — Conocimiento, memoria y territorio",
    description: "Plataforma independiente de investigación y divulgación de conocimiento sobre Tungurahua, Ecuador.",
    url: "https://soytungurahua.org/",
    siteName: "Soy Tungurahua.org",
    locale: "es_EC",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
