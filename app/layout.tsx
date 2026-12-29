import type { Metadata } from "next";
import { Anton, Hanken_Grotesk } from "next/font/google";
import { HashScroll } from "./components/HashScroll";
import { sitePath } from "../lib/site-path";
import "./globals.css";

const condensed = Anton({
  variable: "--condensed",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    ),
    title: {
      default: "Brian Kennedy | home improvement tech",
      template: "%s | Brian Kennedy",
    },
    description:
      "Brian Kennedy tests smart-home gear, rebuilds home networks, and tackles projects that make the house work better.",
    icons: {
      icon: { url: sitePath("/favicon.svg"), type: "image/svg+xml", sizes: "any" },
      shortcut: sitePath("/favicon.png"),
    },
    openGraph: {
      title: "Brian Kennedy | home improvement tech",
      description:
        "Projects, tech, and the house in between. Watch every episode and find the gear used in each build.",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: "Brian Kennedy | home improvement tech",
      description: "Projects, tech, and the house in between.",
    },
  };
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${hanken.variable} ${condensed.variable}`}>
        {children}
        <HashScroll />
      </body>
    </html>
  );
}
