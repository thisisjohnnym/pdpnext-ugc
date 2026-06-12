import localFont from "next/font/local";

export const helveticaExt = localFont({
  src: "../public/fonts/HelveticaNeueLTPro-Ex.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-ui",
  fallback: ["Helvetica Neue", "Helvetica", "Arial", "system-ui", "sans-serif"],
});
