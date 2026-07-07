import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-display",
});
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  title: "Linktree — One link, all of you",
  description: "Create a simple link in bio to share everything you create, curate and sell from your Instagram, TikTok, Twitter and other social profiles.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${fredoka.variable} ${nunito.variable} antialiased`}
        style={{ fontFamily: "var(--font-body), sans-serif" }}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
