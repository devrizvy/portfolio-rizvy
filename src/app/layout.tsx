import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DevRizvy | Full-Stack Developer",
  description: "Awwwards-level creative developer portfolio featuring a cinematic scroll experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-[#050505] text-white/90 selection:bg-blue-500/30`}>
        {children}
      </body>
    </html>
  );
}
