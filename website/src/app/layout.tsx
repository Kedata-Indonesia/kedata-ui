import type { Metadata } from 'next'
import { ThemeProvider } from 'next-themes'
import { Roboto_Mono, Wix_Madefor_Text } from 'next/font/google'
import Script from 'next/script'
import type { PropsWithChildren } from 'react'
import { cx } from 'styled-system/css'
import { ContactDialog, FloatingContactButton } from '~/components/contact-dialog'
import { Toaster } from '~/components/toaster'
import { getPublicUrl } from '~/lib/get-public-url'
import './global.css'

const wixMadeforText = Wix_Madefor_Text({ subsets: ['latin'], variable: '--font-wix-madefor-text' })
const roboto = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
})

const description =
  'A headless UI library with over 50 components designed to build reusable, scalable Design Systems for React, Solid, and Vue.'

export const metadata: Metadata = {
  metadataBase: new URL(getPublicUrl()),
  title: {
    default: 'Kedata UI',
    template: '%s | Kedata UI',
  },
  description,
  keywords: ['react', 'solid', 'vue', 'design systems', 'headless', 'components', 'library'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: 'Kedata-Indonesia',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}

export default function RootLayout(props: PropsWithChildren) {
  return (
    <html lang="en" className={cx(wixMadeforText.variable, roboto.variable)} suppressHydrationWarning>
      <head>
        <Script
          src="https://plausible.io/js/plausible.js"
          data-domain={new URL(getPublicUrl()).hostname}
          strategy="afterInteractive"
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider attribute="class">
          {props.children}
          <ContactDialog>
            <FloatingContactButton />
          </ContactDialog>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
