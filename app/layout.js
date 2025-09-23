// app/layout.js (or layout.tsx if using TS)

import { Outfit } from "next/font/google";
import "./globals.css";

// load the font
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
});

// metadata
export const metadata = {
  title: "Blooger",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
