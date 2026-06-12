import type { Metadata } from "next";
import { Inter, DM_Mono } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import NavigationProgress from "@/components/NavigationProgress";
import { ToastProvider } from "@/components/ui";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agno UI",
  description: "Agno AI Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${dmMono.variable} dark h-full antialiased`}>
      <body className="flex h-full overflow-hidden bg-background text-foreground">
        <ToastProvider>
          <NavigationProgress />
          <Sidebar />
          <div className="flex flex-1 flex-col overflow-hidden">{children}</div>
        </ToastProvider>
      </body>
    </html>
  );
}
