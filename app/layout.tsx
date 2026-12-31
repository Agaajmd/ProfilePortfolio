import type React from "react"
import type { Metadata } from "next"
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import MotionProvider from "@/components/motion-provider"
import { LanguageProvider } from "@/components/language-provider"
import ScrollProgress from "@/components/scroll-progress"

const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" })
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" })

export const metadata: Metadata = {
  metadataBase: new URL("https://nurjagadmuhammaddani.vercel.app"),
  applicationName: "Agaaa Portfolio",
  category: "portfolio",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: true,
    address: false,
    telephone: false,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Agaaa Portfolio",
  },
  alternates: {
    canonical: "/",
  },
  title: "Nur Jagad Muhammad Dani | Full-stack Developer di Malang",
  description: "Portofolio Nur Jagad Muhammad Dani (Agaaa), full-stack developer dan fotografer di Kota Malang: pengalaman, proyek web, sertifikasi, dan karya foto.",
  keywords: ["Nur Jagad Muhammad Dani", "Nur Jagad", "Agaaa", "Full-stack Developer Malang", "Web Developer Malang", "Frontend Developer", "Portfolio", "Fotografer Malang"],
  authors: [{ name: "Nur Jagad Muhammad Dani" }],
  creator: "Nur Jagad Muhammad Dani",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nurjagadmuhammaddani.vercel.app",
    title: "Nur Jagad Muhammad Dani | Full-stack Developer di Malang",
    description: "Portofolio Nur Jagad Muhammad Dani (Agaaa), full-stack developer dan fotografer di Kota Malang: pengalaman, proyek web, sertifikasi, dan karya foto.",
    siteName: "Agaaa Portfolio",
    images: [
      {
        url: "https://nurjagadmuhammaddani.vercel.app/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Nur Jagad Muhammad Dani Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@agaajmd",
    title: "Nur Jagad Muhammad Dani | Full-stack Developer di Malang",
    description: "Portofolio Nur Jagad Muhammad Dani (Agaaa), full-stack developer dan fotografer di Kota Malang: pengalaman, proyek web, sertifikasi, dan karya foto.",
    images: ["https://nurjagadmuhammaddani.vercel.app/twitter-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "DYtXdo-ndLdf8It3CjKCOvoJblxDgu-pzxFVmo1O-X8",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${body.variable} ${display.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LanguageProvider>
            <MotionProvider>
              <div className="flex min-h-screen flex-col bg-background text-foreground">
                <Navbar />
                <ScrollProgress />
                {children}
                <Footer />
              </div>
            </MotionProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
