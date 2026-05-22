import type { Metadata } from "next";
import { Inter, Noto_Sans_SC, Geist } from "next/font/google";
import AuthProvider from "@/components/auth/auth-provider";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const notoSc = Noto_Sans_SC({
  subsets: ["latin"],
  variable: "--font-noto-sc",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "苦瓜 - 会员专属内容",
  description: "苦瓜，清新简洁的会员专属内容平台",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className={cn("font-sans", geist.variable)}>
      <body className={`${inter.variable} ${notoSc.variable} antialiased`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
