import type { Metadata } from "next";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SURTO — Desligue o mundo. Ligue você.",
    template: "%s · SURTO",
  },
  description:
    "SURTO é o neuro-wearable de foco que lê o seu estado neural em tempo real. Verde é dado. Magenta é o pico.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className="min-h-full flex flex-col bg-blackout text-cream antialiased">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
