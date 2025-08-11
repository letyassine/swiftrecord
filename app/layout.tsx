import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SwiftRecord — macOS Recorder",
  description:
    "Fast and intuitive screen recording software for macOS. Capture high-quality videos, tutorials, and presentations with Swift Record - the lightweight Mac screen recorder built for professionals and content creators.",
  keywords: [
    "macOS screen recorder",
    "Swift Record",
    "Mac recording software",
    "screen capture macOS",
    "screen studio",
    "video recorder Mac",
    "macOS screen recording",
    "Mac screen capture tool",
    "screenflow",
    "desktop recorder macOS",
    "screen recording app",
    "Mac video capture",
    "macOS recording utility",
    "screen recorder for Mac",
    "Mac screen recording software",
    "video recording macOS",
    "Swift screen recorder",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
