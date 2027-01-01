import { Press_Start_2P, Nunito, Gochi_Hand } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import ScrollUp from "./components/scrollup/ScrollUp";
import "./globals.css";
import LoaderGate from "./components/loader/LoaderGate";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-press-start",
});

const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nunito",
});

const gochiHand = Gochi_Hand({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-gochi-hand",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://anmsn.vercel.app",
  ),
  title: { default: "anmsn", template: "%s | anmsn" },
  description:
    "Full-stack & applied AI engineer - projects, notes, and experiments.",
  icons: { icon: "/cat.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${pressStart.variable} ${nunito.variable} ${gochiHand.variable}`}
    >
      <body>
        <LoaderGate />
        <Header />
        <main>{children}</main>
        <Footer />
        <ScrollUp />
        <Analytics />
      </body>
    </html>
  );
}
