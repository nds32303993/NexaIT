import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { BackgroundEffects } from "@/components/background-effects";
import { ToastProvider } from "@/components/toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NexaIT Services | Scalable Web & Mobile Solutions",
  description:
    "Modern IT services company website showcasing web, app, UI/UX, and backend expertise.",
  keywords: ["IT services", "web development", "mobile app development", "UI/UX", "backend"],
  openGraph: {
    title: "NexaIT Services",
    description: "We build scalable web and mobile solutions for growing businesses.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <ToastProvider>
            <BackgroundEffects />
            <SiteNavbar />
            <main className="container pt-10">{children}</main>
            <SiteFooter />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
