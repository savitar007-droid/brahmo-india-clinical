import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BRAHMO India Clinical AI — Apollo Chennai",
  description: "India-specific clinical AI assistant for T2DM and cardiovascular disease. Powered by RSSDI, CSI, MoHFW guidelines.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-clinical-bg text-clinical-text antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
