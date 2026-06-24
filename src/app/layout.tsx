import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Palette Café — A Place for Dreamers, Doers & Coffee Lovers",
  description: "Experience the beautifully curated menu at Palette Café. Slide through our brochure, explore artisanal coffees, fresh pastries, and brunch options.",
  keywords: ["cafe", "menu", "palette cafe", "coffee shop", "interactive menu", "brunch", "desserts"],
  authors: [{ name: "Palette Café" }],
  openGraph: {
    title: "Palette Café — Interactive Menu",
    description: "Slide through our brochure, explore artisanal coffees, fresh pastries, and brunch options.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-brand-cream text-brand-charcoal selection:bg-brand-red/20 selection:text-brand-red">
        {children}
      </body>
    </html>
  );
}

