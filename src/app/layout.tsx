import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "base261 — Venture Partner & Infrastructure Advisory",
    template: "%s | base261",
  },
  description:
    "We help early-stage startups access $10K+ in cloud credits, then cut recurring infrastructure bills by 20%–35% as they scale.",
  metadataBase: new URL("https://base261.com"),
  openGraph: {
    title: "base261 — Venture Partner & Infrastructure Advisory",
    description:
      "We help early-stage startups access $10K+ in cloud credits, then cut recurring infrastructure bills by 20%–35% as they scale.",
    url: "https://base261.com",
    siteName: "base261",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "base261 — Venture Partner & Infrastructure Advisory",
    description:
      "We help early-stage startups access $10K+ in cloud credits, then cut recurring infrastructure bills by 20%–35% as they scale.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${newsreader.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink font-sans">
        {children}
      </body>
    </html>
  );
}
