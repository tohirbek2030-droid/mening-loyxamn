import type { AppProps } from 'next/app'
import { ThemeProvider } from '@/components/ui/ThemeProvider'
import '@/app/globals.css'

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange={false}
    >
      <Component {...pageProps} />
    </ThemeProvider>
  )
}
