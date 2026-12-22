import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rafli-portfolio.vercel.app"),
  title: {
    default: "Mohammad Rafli Arifin | BMS Operator & Automation Engineer",
    template: "%s | Mohammad Rafli Arifin",
  },
  description:
    "Portfolio of Mohammad Rafli Arifin, a BMS Operator and Automation Engineer with 3 years of experience in data center operations, electrical systems, BMS, SCADA, and software development.",
  keywords: [
    "Mohammad Rafli Arifin",
    "BMS Operator",
    "Automation Engineer",
    "Data Center Operations",
    "BMS",
    "SCADA",
    "Electrical Engineering",
    "React Native Developer",
    "Next.js Developer",
  ],
  authors: [{ name: "Mohammad Rafli Arifin" }],
  openGraph: {
    title: "Mohammad Rafli Arifin | BMS Operator & Automation Engineer",
    description:
      "Explore my professional experience, engineering projects, and software development portfolio.",
    url: "https://rafli-portfolio.vercel.app",
    siteName: "Mohammad Rafli Arifin Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/profile.jpeg",
        width: 800,
        height: 800,
        alt: "Mohammad Rafli Arifin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Rafli Arifin | Portfolio",
    description: "BMS Operator, Automation Engineer, and Technology Developer.",
    images: ["/images/profile.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
