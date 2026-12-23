import type { Metadata } from "next";
import localFont from "next/font/local";
import { publicAssetPath } from "@/lib/publicAssetPath";
import "./globals.css";

const allura = localFont({
  src: "./fonts/Allura-Regular.woff2",
  variable: "--font-script",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Hidden Treasure Lodge",
  description:
    "Discover Hidden Treasure Lodge, where comfort Meets Pleasure.",
  icons: {
    icon: [
      {
        url: publicAssetPath("/favicon-32x32-1.png"),
        type: "image/png",
        sizes: "32x32",
      },
    ],
    apple: [
      {
        url: publicAssetPath("/apple-touch-icon.png"),
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={allura.variable}>{children}</body>
    </html>
  );
}
