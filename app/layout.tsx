import type { Metadata } from "next";
import "./globals.css";

import { Toaster } from "sonner";
import ThemeProvider from "@/components/providers/ThemeProvider";
import GlobalSchema from "@/components/seo/GlobalSchema";
import ScrollToTop from "@/components/common/ScrollToTop";

export const metadata: Metadata = {
  title: "RSN Estates",
  description: "RSN Estates",
  icons: {
    icon: [
      {
        url: "/images/favicon.png?v=20261221",
        type: "image/png",
        sizes: "1254x1254",
      },
    ],
    shortcut: "/images/favicon.png?v=20261221",
    apple: "/images/favicon.png?v=20261221",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <GlobalSchema />

        <ThemeProvider>
          {children}

          <ScrollToTop />

          <Toaster
            richColors
            position="bottom-center"
            closeButton
            duration={2500}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}