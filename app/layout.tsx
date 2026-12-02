import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { SmoothScroll } from "./components/SmoothScroll";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["800"],
});

const figtree = Figtree({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "Mama Moola — Maternity, money, made simple.",
  description:
    "From pregnancy onwards, Mama Moola helps you build your child's wealth, with family cash gifts, everyday savings and rewards all working together.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${figtree.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#FFF6EC] text-[#14173A] font-sans">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
