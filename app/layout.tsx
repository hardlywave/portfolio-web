import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteDescription =
  "Portfolio of Denis Timofeenko — Frontend-focused Software Engineer skilled in React, Next.js, and TypeScript. Building scalable web applications and exploring backend and cloud technologies.";

export const metadata: Metadata = {
  title: "Denis Timofeenko | Software Engineer Portfolio",
  description: siteDescription,
  keywords: [
    "Denis Timofeenko",
    "Software Engineer",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Full-Stack Developer",
    "Portfolio",
  ],
  authors: [{ name: "Denis Timofeenko" }],
  openGraph: {
    title: "Denis Timofeenko | Software Engineer Portfolio",
    description: siteDescription,
    siteName: "Denis Timofeenko Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Denis Timofeenko | Software Engineer Portfolio",
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
