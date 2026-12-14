
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title:{
    default: "TugasKu",
    template: "%s | TugasKu",
  },
  description: "Aplikasi sederhana untuk mengelola tugas harian."
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <nav className="flex items-center justify-between border-b bg-white px-8 py-4">
          <h1 className="text-xl font-bold text-blue-600">
            TugasKu!
          </h1>

          <div className="flex gap-6">
            <Link href="/">Home</Link>
            <Link href="/about">Tentang Kami</Link>
            <Link href="/tasks">Tugas</Link>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}
