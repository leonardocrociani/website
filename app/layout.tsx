import { Credits } from "@/components/sections/credits";
import { Header } from "@/components/sections/header";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Leonardo Crociani",
  description: "Leonardo Crociani's personal website",
  openGraph: {
    images: [
      {
        url: "https://crociani.info/me.png",
        width: 400,
        height: 400,
        alt: "Leonardo Crociani's personal website",
      },
    ]
  }
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <div>
          <main className="container flex flex-col justify-between mx-auto min-h-screen p-8 max-w-3xl">
            <div className="flex flex-col gap-12">
              <Header />
              {children}
            </div>
            <Credits />
          </main>
        </div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
