import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://wdd430-portfolio-swart-five.vercel.app"),
  title: {
    default: "Pascal Okezie | Portfolio",
    template: "%s | Pascal Okezie",
  },
  description: "Portfolio of Pascal Okezie, a web developer building with Next.js, React and TypeScript.",
  openGraph: {
    siteName: "Pascal Okezie",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-gray-900">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
