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
    "Discover Hidden Treasure Lodge, where comfort meets nature.",
  icons: {
    icon: [
      { url: publicAssetPath("/favicon.ico"), sizes: "any" },
      {
        url: publicAssetPath("/favicon-16x16.png"),
        type: "image/png",
        sizes: "16x16",
      },
      {
        url: publicAssetPath("/favicon-32x32.png"),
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
