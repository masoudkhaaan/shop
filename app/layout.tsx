import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import "./globals.css";
const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "Shopping",
  description: "Shopping",
};

const vazirFont = localFont({
  src: "../public/font/Vazirmatn-FD-Regular.woff2",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      dir="rtl"
      className={cn("font-sans", geist.variable)}>
      <body className={`${vazirFont.className} antialiased overflow-x-hidden`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
