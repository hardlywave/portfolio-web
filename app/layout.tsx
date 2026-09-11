import type { Metadata } from "next";
import { FONT_CLASSNAMES, GLOBAL_FONTS, fontVars } from "@/constants/fonts";
import "./globals.css";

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
      {/* Fonts live in constants/fonts.ts — the role variables set here are the
          site-wide default that every module inherits unless it overrides it. */}
      <body
        className={`${FONT_CLASSNAMES} antialiased`}
        style={fontVars(GLOBAL_FONTS)}
      >
        {children}
      </body>
    </html>
  );
}
