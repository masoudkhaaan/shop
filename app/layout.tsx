import type { Metadata } from "next";
import localFont from "next/font/local";
export const metadata: Metadata = {
  title: "Shopping",
  description: "Shopping",
};

const vazirFont = localFont({
  src: "../public/font/Vazirmatn-FD-Regular.woff2",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html>
      <body className={`${vazirFont.className}antialiased`}>{children}</body>
    </html>
  );
}
