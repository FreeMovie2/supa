import type { Metadata } from "next";
import { Noto_Sans_Thai, Noto_Serif_Thai } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";

const fontSans = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap"
});

const fontSerif = Noto_Serif_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "SUPA — Your daily scent",
    template: "%s — SUPA"
  },
  description:
    "SUPA คือแบรนด์น้ำหอมที่ออกแบบมาให้เป็น “กลิ่นประจำตัว” มากกว่าน้ำหอมแฟชั่น",
  openGraph: {
    title: "SUPA — Your daily scent",
    description: "กลิ่นที่ดี ไม่จำเป็นต้องดัง แต่ควรอยู่กับเราได้ทุกวัน",
    images: [{ url: "/og.svg" }]
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.svg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${fontSans.variable} ${fontSerif.variable}`}>
      <body className="font-sans">
        <div className="min-h-dvh">
          <Header />
          <main className="pb-10">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

