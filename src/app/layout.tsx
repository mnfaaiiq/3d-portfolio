import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import FilmGrain from "@/components/layout/FilmGrain";
import { Providers } from "@/lib/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Muhamad Nur Faiq | Cinematic 3D Portfolio",
  description: "Senior Creative Front-end Engineer specializing in cinematic, scroll-driven web experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased overflow-hidden bg-[#030303]`}>
        <Providers>
          <FilmGrain />
          {children}
        </Providers>
      </body>
    </html>
  );
}
