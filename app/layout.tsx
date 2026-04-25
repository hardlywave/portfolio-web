import type { Metadata } from "next";
import { Orbitron, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "700", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const siteDescription =
  "Portfolio of Denis Tsimafeyenka - Frontend-focused Software Engineer skilled in React, Next.js, and TypeScript. Building scalable web applications and exploring backend and cloud technologies.";

export const metadata: Metadata = {
  title: "Denis Tsimafeyenka | Software Engineer",
  description: siteDescription,
  keywords: [
    "Denis Tsimafeyenka",
    "Software Engineer",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Denis Tsimafeyenka" }],
  openGraph: {
    title: "Denis Tsimafeyenka | Software Engineer",
    description: siteDescription,
    siteName: "Denis Tsimafeyenka Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Denis Tsimafeyenka | Software Engineer",
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${orbitron.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
