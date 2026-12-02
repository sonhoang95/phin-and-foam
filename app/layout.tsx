import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const displayFont = localFont({
  src: [
    {
      path: "../public/fonts/Fraunces-Regular.ttf",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../public/fonts/Fraunces-Italic.ttf",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia"],
});

const bodyFont = localFont({
  src: "../public/fonts/DMSans-Regular.ttf",
  weight: "100 1000",
  variable: "--font-body",
  display: "swap",
  fallback: ["Arial"],
});

export const metadata: Metadata = {
  title: "Phin & Foam | Modern Vietnamese Coffee",
  description:
    "Modern Vietnamese coffee with real ingredients and house-made creams. Find Phin & Foam drops and pop-ups in North Austin, or book us for your next event.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
