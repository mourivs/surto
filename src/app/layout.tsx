import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/system/SmoothScroll";
import { Preloader } from "@/components/system/Preloader";
import { RotateGate } from "@/components/system/RotateGate";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import "./globals.css";

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SURTO, Desligue o mundo. Ligue você.",
    template: "%s · SURTO",
  },
  description:
    "SURTO é o wearable neural de foco que lê o seu estado neural em tempo real. Verde é dado. Magenta é o pico.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`h-full ${plexMono.variable}`}>
      <body className="min-h-full bg-blackout text-cream antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('surto-theme')==='light')document.documentElement.setAttribute('data-theme','light');}catch(e){}",
          }}
        />
        <SmoothScroll>
          <Preloader />
          <RotateGate />
          <SiteHeader />
          {children}
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
