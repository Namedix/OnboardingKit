import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'OnboardingKit - Build onboarding that actually converts',
  description: 'Dev-first onboarding builder with native SDKs for iOS and Android. Drag-and-drop onboarding screens, run A/B tests, and ship high-converting flows.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

