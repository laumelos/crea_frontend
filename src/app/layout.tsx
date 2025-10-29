import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/shared/layout/Sidebar";
import Footer from "@/components/shared/layout/Footer";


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
        <Sidebar />
        <div className="flex flex-col h-screen space-between flex-1 ">
          <section className='flex flex-col flex-1 overflow-y-auto py-8 px-12 bg-primary-100'>
            <main className="flex-1 p-6">{children}</main>
          </section>
          <Footer/>
        </div>
      </body>
    </html>
  );
}
