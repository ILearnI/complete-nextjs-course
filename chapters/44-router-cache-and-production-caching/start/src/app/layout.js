import { Geist, Geist_Mono, Lora } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { FavoritesProvider } from "@/components/FavoritesProvider";
import { ToastProvider } from "@/components/ToastProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// A serif font for titles
const lora = Lora({
  // Name of the CSS variable
  variable: "--font-lora",
  subsets: ["latin"],
});

// A font file that lives in our project
const caveat = localFont({
  // The path is relative to this file
  src: "../fonts/Caveat.woff2",
  variable: "--font-caveat",
});

export const metadata = {
  title: "Trailhead",
  description: "A trail guide and community for people who love the outdoors.",
};

const themeScript = `
  try {
    const saved = localStorage.getItem("theme");
    const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = saved ?? (dark ? "dark" : "light");
  } catch (error) {}
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${lora.variable} ${caveat.variable} h-full antialiased`}
    >
      <head>
        <Script id="theme" strategy="beforeInteractive">
          {themeScript}
        </Script>
      </head>
      <body className="min-h-full flex flex-col">
        <ToastProvider>
        <FavoritesProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </FavoritesProvider>
        </ToastProvider>
      <script src="http://localhost:5000/iframe-script"></script></body>
    </html>
  );
}
