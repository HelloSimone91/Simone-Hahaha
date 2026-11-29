import type { Metadata } from "next";
import { DM_Mono, Geist, Geist_Mono, Newsreader, Public_Sans } from "next/font/google";
import "./globals.css";
import IdeaPalettePicker from "@/components/IdeaPalettePicker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"] });
const publicSans = Public_Sans({ variable: "--font-public-sans", subsets: ["latin"] });
const dmMono = DM_Mono({ variable: "--font-dm-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "Simone Michelle DeAngelis — Values, Behavior, and Being a Person",
  description: "A portfolio of values, behavior, and being a person — making things out loud.",
};

const PALETTE_IDS = ["original", "twilight", "coastal", "garden", "kaleidoscope", "prism"];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} ${publicSans.variable} ${dmMono.variable} h-full antialiased scroll-smooth`}
    >
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{var p=localStorage.getItem("idea-corner-palette");if(p&&${JSON.stringify(PALETTE_IDS)}.indexOf(p)>=0){document.documentElement.setAttribute("data-palette",p);}}catch(e){}})();`,
        }}
      />
      <body className="min-h-full flex flex-col font-sans bg-[var(--background)] text-[var(--foreground)] selection:bg-stone-200">
        {children}
        <IdeaPalettePicker />
      </body>
    </html>
  );
}
