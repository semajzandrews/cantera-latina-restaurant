import type { Metadata } from "next";
import SmoothScroll from "./components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cantera Latina — Latin kitchen on Main St, City of Orange NJ",
  description:
    "Stone, masa and open fire. Empanadas, arepas, bandeja paisa, mariscos and morning cafe con leche on Main Street, City of Orange NJ. Open from 5:30 AM.",
  openGraph: {
    title: "Cantera Latina · City of Orange NJ",
    description: "A Latin kitchen of stone and fire. From first light to last call on Main St.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://images.pexels.com" />
      </head>
      <body className="bg-char text-bone stone-grain min-h-screen antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
