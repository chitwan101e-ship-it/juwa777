import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const geist = Geist({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Juwa777 Casino - Play Real Money Games Online",
  description:
    "Discover Juwa777 Casino - the ultimate online gaming platform with real money slots, fish games, and fast payouts. Download the Juwa777 app for Android and iOS today.",
  keywords: "juwa777, juwa777 casino, juwa777 download, juwa777 apk, juwa 777, online casino",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Juwa777 Casino - Play Real Money Games Online",
    description:
      "Discover Juwa777 Casino - the ultimate online gaming platform with real money slots, fish games, and fast payouts.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geist.className} font-sans antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
