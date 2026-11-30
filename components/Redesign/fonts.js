import { Bricolage_Grotesque, Manrope } from "next/font/google";

// Display face for headlines, humanist sans for body copy.
export const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--pb-font-display",
  display: "swap",
  adjustFontFallback: false,
});

export const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--pb-font-body",
  display: "swap",
});

export const fontVars = `${display.variable} ${body.variable}`;
