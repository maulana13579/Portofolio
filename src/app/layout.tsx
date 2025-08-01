import type { Metadata } from "next";
import { ReactNode } from "react";
import "./globals.css";
import DefaultLayout from "@/components/default_layout/default_layout";

export const metadata: Metadata = {
  title: "Arfa Banu Maulana",
  description: "Personal Website of Arfa Banu Maulana",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode}) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      > 
      <DefaultLayout>{children}</DefaultLayout>
      </body>
    </html>
  );
}
