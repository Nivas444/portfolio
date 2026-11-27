import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nivas M | AI/ML Engineer",
  description:
    "Portfolio of Nivas M — AI/ML Engineer specializing in computer vision, generative AI, voice automation, RAG pipelines, FastAPI backends, and edge deployment.",
  keywords: ["Nivas M", "AI/ML Engineer", "Computer Vision", "RAG", "LLMs", "Voice AI", "YOLOv8", "FastAPI", "Qdrant", "Docker", "Portfolio"],
  authors: [{ name: "Nivas M", url: "https://github.com/Nivas444" }],
  creator: "Nivas M",
  openGraph: {
    type: "website",
    title: "Nivas M | AI/ML Engineer",
    description: "AI/ML Engineer building computer vision, generative AI, voice automation, and RAG solutions.",
    siteName: "Nivas M Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nivas M | AI/ML Engineer",
    description: "AI/ML Engineer · Computer Vision · Gen AI · RAG",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
