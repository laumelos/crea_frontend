import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/shared/layout/Sidebar";
import Footer from "@/components/shared/layout/Footer";
import { ApprovalPageProvider } from "@/context/ApprovalPageContext";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "AprovIA",
  description: "Aproveitamento Automatizado de Disciplinas - Ceuma",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} font-sans antialiased flex w-full h-screen bg-primary-200`}
        cz-shortcut-listen="true"
      >
        {children}
      </body>
    </html>
  );
}
