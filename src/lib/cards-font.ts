import { Inter } from 'next/font/google'

/** Cards pages use Inter. The rest of the site keeps its existing faces. */
export const cardsFont = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  adjustFontFallback: false,
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
})

/** Heavy Inter for the home name. A metric fallback keeps the swap from shifting layout. */
export const cardsDisplayFont = Inter({
  subsets: ['latin'],
  weight: '800',
  display: 'swap',
  adjustFontFallback: true,
  fallback: ['Arial', 'Helvetica', 'sans-serif'],
})
