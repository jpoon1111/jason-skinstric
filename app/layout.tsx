import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ReduxProvider from "./lib/providers/reduxProvider";
import Navbar from "./components/Navbar";



const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Skinstric",
  description: "Your AI Skin Analysis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.className} antialiased text-[#1A1B1C]`}
    >
      <body className="min-h-full flex flex-col">
        <ReduxProvider>
          <Navbar />

          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
