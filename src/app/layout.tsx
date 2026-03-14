import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CurbEase | Effortless Waste Management",
  description: "Effortless waste management for modern neighborhoods. We take the hassle out of trash day so you can focus on what matters.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body
        className={`${plusJakartaSans.variable} antialiased bg-white dark:bg-[#141e18] text-slate-900 dark:text-slate-100`}
      >
        {children}
      </body>
    </html>
  );
}
