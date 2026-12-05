import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/shared/site-header";


const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans-loaded",
  display: "swap",
});

const heading = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal"],
  variable: "--font-heading-loaded",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MOTOR / 2",
  description: "A considered collection of current cars.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${heading.variable} ${mono.variable}`}
    >
      <body className="font-sans font-medium antialiased">
        <SiteHeader />
        {children}
        <footer className="mx-auto flex w-[calc(100%-3rem)] max-w-295 justify-between border-t border-line py-7 font-sans font-semibold text-[11px] uppercase tracking-[0.08em] text-muted max-[760px]:w-[calc(100%-2rem)] max-[760px]:flex-col max-[760px]:gap-3">
          <span>MOTOR / 2</span>
          <span>Made for the next drive</span>
        </footer>
      </body>
    </html>
  );
}
