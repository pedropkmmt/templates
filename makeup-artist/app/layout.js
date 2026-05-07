import "./globals.css";
import { Italiana, Jost } from "next/font/google";

const italiana = Italiana({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: " Makeup Artist",
  description:
    "Make Artist",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${italiana.variable} ${jost.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
