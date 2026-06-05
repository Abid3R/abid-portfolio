import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Abid — Developer & Designer",
  description:
    "Personal portfolio of Abid — building premium digital experiences with code, design, and motion.",
  metadataBase: new URL("https://abid.dev"),
  openGraph: {
    title: "Abid — Developer & Designer",
    description:
      "Premium digital experiences crafted with code, design, and motion.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} dark`}
      suppressHydrationWarning
    >
      <body className="bg-bg text-text font-sans antialiased min-h-dvh">
        {children}
      </body>
    </html>
  )
}
