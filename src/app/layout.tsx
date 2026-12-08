import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sales Analytics Dashboard | Next.js 15 Atomic Design",
  description: "Interactive 2022-2024 sales visualization dashboard built with Next.js 15, TypeScript, Tailwind CSS, and Recharts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
