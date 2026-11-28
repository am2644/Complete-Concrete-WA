import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import IconSprite from "@/components/site/IconSprite";
import { assetUrl } from "@/lib/site";
import "./globals.css";

const oswald = localFont({
  src: "./fonts/Oswald-latin.woff2",
  weight: "200 700",
  variable: "--font-oswald",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/Inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Exposed Aggregate Driveways & Concrete in Baldivis | Complete Concrete WA",
  description:
    "Owner-led concrete work in Baldivis and Perth's south metro — exposed and honed aggregate driveways, alfresco areas, pool surrounds, paths and shed slabs. 5.0 Google rating. Free quotes.",
  icons: { icon: assetUrl("/assets/favicon.svg") },
  openGraph: {
    type: "website",
    title: "Exposed Aggregate Driveways & Concrete in Baldivis | Complete Concrete WA",
    description:
      "Owner-led concrete work in Baldivis and Perth's south metro — exposed and honed aggregate driveways, alfresco areas, pool surrounds, paths and shed slabs. 5.0 Google rating. Free quotes.",
    images: [assetUrl("/assets/hero-poster.jpg")],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#1D2529",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${oswald.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-white font-sans text-slate-900 antialiased">
        <IconSprite />
        {children}
      </body>
    </html>
  );
}
