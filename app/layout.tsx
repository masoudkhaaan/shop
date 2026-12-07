import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import "./globals.css";
const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Shopping",
  description: "Shopping",
};

const vazirFont = localFont({
  src: "../public/font/Vazirmatn-FD-Regular.woff2",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className={cn("font-sans", geist.variable)}>
      <body className={`${vazirFont.className} antialiased`}>{children}</body>
    </html>
  );
}
