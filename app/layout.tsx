import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "./components/SmoothScrollProvider";
import CustomCursor from "./components/CustomCursor";
import Grain from "./components/Grain";
import Preloader from "./components/Preloader";

export const metadata: Metadata = {
  title: "Magical Interiors by Mansi Pawar | Luxury Interior Design, Pune",
  description:
    "Magical Interiors by Mansi Pawar is a Pune-based luxury interior design studio crafting timeless spaces with soft minimalism, architectural elegance, and high-end decor.",
  keywords: ["interior design", "Pune", "luxury interiors", "Mansi Pawar", "minimalist design"],
  openGraph: {
    title: "Magical Interiors by Mansi Pawar",
    description: "Sprinkling a little magic into your lifestyle 🪄",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;0,900;1,400;1,500&family=Inter:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CustomCursor />
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
