import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "",
  description: "",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* area header */}
        <header>
          <Image
            src={"/images/logo.png"}
            width={320}
            height={60}
            alt="Logo UTI"
            loading="eager"
          />
        </header>

        {/* area content */}
        <main>{children}</main>
        <Toaster />

        {/* area footer */}
        <footer>&copy; 2026. Nama Anda</footer>
      </body>
    </html>
  );
}
