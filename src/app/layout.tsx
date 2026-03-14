import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { PageTransition } from "@/components/ui/PageTransition";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "NIKE INSPIRED — Modern Sneaker & Apparel Showcase",
  description:
    "A premium concept storefront inspired by the future of performance and street culture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bebas.variable} ${inter.variable} page-noise bg-black text-white antialiased font-body`}
      >
        <AmbientBackground />
        <CursorGlow />
        <Navbar />
        <PageTransition>
          <main className="pt-20">{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
