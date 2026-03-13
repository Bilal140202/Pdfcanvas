import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NoteCanvas - Ultimate Free Note-Taking App",
  description: "The most powerful, privacy-first note-taking app. 100% free, no data collection, works offline. Better than GoodNotes, Notability, and Notewise combined.",
  keywords: ["note-taking", "drawing", "canvas", "stylus", "free", "open-source", "privacy", "cross-platform", "GoodNotes alternative", "Notability alternative"],
  authors: [{ name: "NoteCanvas Team" }],
  openGraph: {
    title: "NoteCanvas - Ultimate Free Note-Taking App",
    description: "100% free, privacy-first note-taking. Works on any device.",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "NoteCanvas - Ultimate Free Note-Taking App",
    description: "100% free, privacy-first note-taking. Works on any device.",
    images: ["/og-image.png"],
  },
  manifest: "/manifest.json",
  themeColor: "#000000",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}