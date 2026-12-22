import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "./components/site";
import { Footer } from "./components/ui";
import "./globals.css";

const roboto = localFont({
  src: "./fonts/roboto-latin.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: { default: "Rebulk | Software for rail and bulk operations", template: "%s | Rebulk" },
  description: "Manage railcars, trucks, inventory, and billing in one place with Rebulk.",
  icons: { icon: "/media/rebulk-app-icon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={roboto.variable}><body>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main">{children}</main>
    <Footer />
  </body></html>;
}
