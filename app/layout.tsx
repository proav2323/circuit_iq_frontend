"use client";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import { usePathname } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  const pathname = usePathname();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-row w-full">
        <Sidebar />
        <div
          className={`flex-1 ${pathname !== "/auth" ? "ml-0 md:ml-[30vw] lg:ml-[25vw] xl:ml-[20vw] flex flex-col" : "ml-0"}`}
        >
          {children}
        </div>
      </body>
    </html>
  );
}
