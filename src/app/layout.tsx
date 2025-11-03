import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TransitionProvider from "@/components/providers/TransitionProvider";
import ScrollProvider from "@/components/providers/ScrollProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kaliversee.store | Web Tasarım ve Geliştirme Ajansı",
  description: "Awwwards kalitesinde 3D animasyonlu, modern web siteleri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${inter.className} bg-background text-gray-100`}>
        <ScrollProvider>
          <Header />
          <main className="pt-16">
            <TransitionProvider>{children}</TransitionProvider>
          </main>
          <Footer />
        </ScrollProvider>
      </body>
    </html>
  );
}
