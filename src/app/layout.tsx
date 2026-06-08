import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sai Chandra Kiran | AI Engineer & AI Agent Developer Portfolio",
  description: "Explore the personal brand and professional portfolio of Sai Chandra Kiran Uppalapati, specializing in AI Agents, RAG pipelines, LLM systems, and high-performance intelligent software.",
  keywords: [
    "AI Engineer Portfolio",
    "AI Developer",
    "AI Agent Developer",
    "Generative AI Engineer",
    "AI Internship Candidate",
    "Machine Learning Portfolio",
    "Sai Chandra Kiran Uppalapati"
  ],
  authors: [{ name: "Sai Chandra Kiran Uppalapati" }],
  openGraph: {
    title: "Sai Chandra Kiran | AI Engineer Portfolio",
    description: "Building Intelligent Systems, AI Agents, and the Future of Software.",
    url: "https://saichandrakiran.dev", // generic domain fallback
    siteName: "Sai Chandra Kiran Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sai Chandra Kiran | AI Engineer Portfolio",
    description: "Building Intelligent Systems, AI Agents, and the Future of Software.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased text-foreground bg-background">
        {children}
      </body>
    </html>
  );
}
