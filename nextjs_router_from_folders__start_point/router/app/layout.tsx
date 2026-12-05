import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Router",
  description: "",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex border-4 border-blue-700">
        <nav className="flex flex-col border-4 border-yellow-400 w-1/4 p-2">
          <Link href="/home">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/blog/blog1">Blog 1</Link>
          <Link href="/blog/blog2">Blog 2</Link>
        </nav>
        <div className="flex-1 border-4 border-red-700 p-2 text-center">{children}</div>
      </body>
    </html>
  );
}
