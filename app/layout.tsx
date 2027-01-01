import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CircuitIQ — AI Electronics Intelligence",
  description:
    "Understand any circuit from a photo or diagram. CircuitIQ detects components, rebuilds connections, calculates values, simulates behaviour and explains it all.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('circuitiq-theme')==='light')document.documentElement.classList.add('light')}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
