import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { FavoritesProvider } from "@/components/FavoritesProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <FavoritesProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </FavoritesProvider>
      <script src="http://localhost:5000/iframe-script"></script></body>
    </html>
  );
}
