import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RoadmapProvider } from "@/context/RoadmapContext";
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Educator",
  description: "Your roadmap to success.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <RoadmapProvider>
            <div><Toaster position="bottom-right" /></div>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              {/* We are adding a centered container for the page content */}
              <main className="flex-grow">
                <div className="container mx-auto px-4 py-8">
                  {children}
                </div>
              </main>
              <Footer />
            </div>
          </RoadmapProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}