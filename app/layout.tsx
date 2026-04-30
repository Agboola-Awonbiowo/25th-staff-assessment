import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import AppToaster from "@/components/ui/AppToaster";
import "./globals.css";

const sans = Inter({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Candidate Applications | Talent Acquisition Platform",
  description: "Submit and manage candidate job applications",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${mono.variable} font-sans antialiased`}>
        {children}
        <AppToaster />
      </body>
    </html>
  );
}
