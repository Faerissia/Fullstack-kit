import type { Metadata } from "next";
import "./globals.css";
import { ProgressProvider } from "@/lib/progress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PasswordGate from "@/components/PasswordGate";

export const metadata: Metadata = {
  title: "FullstackKit — เรียน Fullstack Developer ตั้งแต่ Basic",
  description:
    "แพลตฟอร์มสอนเขียนโปรแกรมสำหรับมือใหม่ทีละขั้น เรียนรู้ตั้งแต่พื้นฐานจนเป็น Fullstack Developer มีให้เลือกทั้งสาย JavaScript และ Python",
  keywords: [
    "เรียนเขียนโปรแกรม",
    "Fullstack Developer",
    "มือใหม่",
    "JavaScript",
    "Python",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body>
        <ProgressProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
              <PasswordGate>{children}</PasswordGate>
            </main>
            <Footer />
          </div>
        </ProgressProvider>
      </body>
    </html>
  );
}
