import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Arpit — Full Stack Developer",
    template: "%s | Arpit — Full Stack Developer",
  },
  description:
    "Portfolio of Arpit, a Full Stack Developer building modern, scalable web applications. Explore my projects, skills, and writings.",
  keywords: ["full stack developer", "react", "next.js", "node.js", "portfolio", "arpit"],
  authors: [{ name: "Arpit" }],
  openGraph: {
    type: "website",
    title: "Arpit — Full Stack Developer",
    description: "Portfolio of Arpit, a Full Stack Developer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider>
          <div className="relative">
            {/* Floating art deco background elements */}
            <div className="floating-diamond fixed top-20 left-10 animate-pulse z-0 pointer-events-none" />
            <div className="floating-diamond fixed bottom-20 right-10 animate-[float_8s_ease-in-out_infinite] z-0 pointer-events-none" />
          </div>
          <Navbar />
          <main className="relative z-10">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
