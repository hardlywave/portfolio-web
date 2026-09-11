/**
 * GLOBAL FONT CONFIG
 *
 * Single place where every font of the site is loaded and mapped to a role.
 *
 * How it works:
 *   1. Every font is loaded once here and exposes a CSS variable
 *      (e.g. `--font-orbitron`) through `FONT_CLASSNAMES`, applied on <body>.
 *   2. The site never uses those raw variables. It uses ROLE variables instead:
 *        --font-display  → headings / big type
 *        --font-body     → base text
 *        --font-mono     → HUD, code, technical labels
 *      `GLOBAL_FONTS` decides which real font each role points at.
 *   3. Every module gets an optional `fonts` prop. Whatever it does not
 *      override is inherited from the global theme.
 *
 * ── Change the font everywhere ────────────────────────────────────────────
 *   Edit `GLOBAL_FONTS` below. Nothing else has to change.
 *
 * ── Change the font of ONE module ─────────────────────────────────────────
 *   a) add the font here (see "ADD A NEW FONT" below), or create it locally
 *      in the module's own file with `defineFont(...)`;
 *   b) pass it to the module as a parameter:
 *        <AboutModule fonts={{ display: FONTS.orbitron }} />
 *
 * ── ADD A NEW FONT ────────────────────────────────────────────────────────
 *   import { Rajdhani } from "next/font/google";
 *
 *   const rajdhani = Rajdhani({
 *     variable: "--font-rajdhani",
 *     subsets: ["latin"],
 *     weight: ["500", "700"],
 *   });
 *
 *   // then add it to the FONTS registry:
 *   rajdhani: defineFont(rajdhani, "--font-rajdhani", "sans-serif"),
 *
 *   Fonts added to `FONTS` are automatically declared on <body>, so they can
 *   be used by any module. A font defined outside this file (locally, in a
 *   module) works too — `moduleFontProps` puts its class on the module root.
 */

import type { CSSProperties } from "react";
import { JetBrains_Mono, Orbitron } from "next/font/google";

/** What a `next/font` loader returns when called with a `variable` option. */
type LoadedFont = { variable: string };

/* ============ LOADED FONTS ============ */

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

/* ============ FONT TOKEN ============ */

export type FontToken = {
  /** CSS variable holding the loaded family, e.g. `--font-orbitron`. */
  variable: string;
  /** Ready-to-use `font-family` value, fallbacks included. */
  stack: string;
  /** Class that declares `variable`. Must be on the element that uses it. */
  className: string;
};

/**
 * Wraps a `next/font` loader result into a token usable as a module parameter.
 * `cssVariable` must match the `variable` passed to the loader.
 */
export function defineFont(
  font: LoadedFont,
  cssVariable: string,
  fallback: string,
): FontToken {
  return {
    variable: cssVariable,
    stack: `var(${cssVariable}), ${fallback}`,
    className: font.variable,
  };
}

/* ============ REGISTRY ============ */

/** Every font available site-wide. */
export const FONTS = {
  orbitron: defineFont(orbitron, "--font-orbitron", '"Rajdhani", sans-serif'),
  jetbrainsMono: defineFont(
    jetbrainsMono,
    "--font-jetbrains-mono",
    '"IBM Plex Mono", ui-monospace, monospace',
  ),
} satisfies Record<string, FontToken>;

/** Classes declaring every registered font — goes on <body>. */
export const FONT_CLASSNAMES = Object.values(FONTS)
  .map((f) => f.className)
  .join(" ");

/* ============ ROLES ============ */

export type FontRole = "display" | "body" | "mono";

export type FontTheme = Record<FontRole, FontToken>;

/** What a module accepts as its `fonts` parameter. */
export type FontOverrides = Partial<FontTheme>;

/** Role → CSS variable the stylesheet reads. */
export const FONT_ROLE_VARS: Record<FontRole, string> = {
  display: "--font-display",
  body: "--font-body",
  mono: "--font-mono",
};

/** Default font of every role. CHANGE HERE TO CHANGE THE WHOLE SITE. */
export const GLOBAL_FONTS: FontTheme = {
  display: FONTS.orbitron,
  body: FONTS.jetbrainsMono,
  mono: FONTS.jetbrainsMono,
};

/* ============ HELPERS ============ */

/**
 * Turns a font theme (or a partial override) into inline CSS role variables.
 * Roles left out are inherited from the parent — i.e. from `GLOBAL_FONTS`.
 */
export function fontVars(fonts?: FontOverrides): CSSProperties {
  const style: Record<string, string> = {};
  for (const role of Object.keys(FONT_ROLE_VARS) as FontRole[]) {
    const token = fonts?.[role];
    if (token) style[FONT_ROLE_VARS[role]] = token.stack;
  }
  return style as CSSProperties;
}

/**
 * Props for a module root element: the overridden role variables plus the
 * classes declaring those fonts (needed when a font is defined locally,
 * outside the global registry).
 *
 *   <div {...moduleFontProps(fonts, "module-inner hero-inner")}>
 */
export function moduleFontProps(
  fonts: FontOverrides | undefined,
  className?: string,
  style?: CSSProperties,
): { className: string; style: CSSProperties } {
  const fontClasses = fonts
    ? [...new Set(Object.values(fonts).map((f) => f.className))]
    : [];

  return {
    className: [className, ...fontClasses].filter(Boolean).join(" "),
    style: { ...fontVars(fonts), ...style },
  };
}
