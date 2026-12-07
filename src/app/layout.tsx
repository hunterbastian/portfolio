import localFont from 'next/font/local'
import './globals.css'
import './playground.css'
import './viewport.css'
import './dark-theme.css'
import './home-editorial.css'
import './home-showcase.css'
import './loading.css'
import './cards.css'
import DocumentShell from '@/components/DocumentShell'
import LoadingIndicator from '@/components/LoadingIndicator'
import Footer from '@/components/Footer'
import PerformanceMonitor from '@/components/PerformanceMonitor'
import PageTransition from '@/components/PageTransition'
import SmoothScroll from '@/components/SmoothScroll'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/react'
import Script from 'next/script'
import type { ReactNode } from 'react'
import MotionProvider from '@/components/MotionProvider'
import { Agentation } from 'agentation'
import TopMeta from '@/components/TopMeta'
import JoyfulLayer from '@/components/JoyfulLayer'
import ScrollToTop from '@/components/ScrollToTop'
import HoverSoundCue from '@/components/HoverSoundCue'
import ProgressiveBlur from '@/components/ProgressiveBlur'
import { getLauncherProjectSources } from '@/lib/launcher'
import { getAllProjects } from '@/lib/projects'
import { siteConfig } from '@/lib/site'
import { getSiteMetadata } from '@/lib/site-metadata'
import { SoundProvider } from '@/lib/sounds/context'
import { HOME_SHOWCASE_CANVAS, HOME_SHOWCASE_INK, HOME_SHOWCASE_THEME_STORAGE_KEY } from '@/lib/home-showcase'
import { getSiteStructuredData } from '@/lib/structured-data'
import { telemetryConfig } from '@/lib/telemetry'
// Self-hosted Paper Mono; existing font utilities share this variable face.
const paperMono = localFont({
  src: '../../public/fonts/paper-mono-variable.woff2',
  weight: '100 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-paper-mono',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
  adjustFontFallback: false,
})

const dmSans = localFont({
  src: '../../public/fonts/dm-sans-latin-wght-normal.woff2',
  weight: '100 1000',
  variable: '--font-dm-sans',
  display: 'swap',
})


export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
}

const faviconVersion = siteConfig.faviconVersion
const homeShowcaseBoot = `try{localStorage.removeItem("${HOME_SHOWCASE_THEME_STORAGE_KEY}")}catch(e){}function hbLight(extra){document.documentElement.dataset.homeShowcase="true";if(extra)document.documentElement.dataset[extra]="true";var t=document.querySelector('meta[name="theme-color"]');if(t)t.setAttribute("content","${HOME_SHOWCASE_CANVAS}");var s=document.querySelector('meta[name="color-scheme"]');if(s)s.setAttribute("content","light");var a=document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');if(a)a.setAttribute("content","default");}function hbCards(){document.documentElement.dataset.cardsPortfolio="true";var t=document.querySelector('meta[name="theme-color"]');if(t)t.setAttribute("content","#0E0E0D");var s=document.querySelector('meta[name="color-scheme"]');if(s)s.setAttribute("content","dark");var a=document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');if(a)a.setAttribute("content","black-translucent");}var path=(location.pathname||"/").replace(/\\/+$/,"")||"/";if(path==="/"||path==="/projects"||path==="/cv"||path.indexOf("/directions/")===0){hbCards();}if(location.pathname==="/playground"){hbLight("playgroundShowcase");}var known=path==="/"||path==="/projects"||path==="/playground"||path==="/cv"||path==="/about"||path==="/archive"||path==="/logo"||path.indexOf("/projects/")===0||path.indexOf("/directions/")===0||path.indexOf("/tools/")===0;if(!known){hbLight("notFoundShowcase");}`

export const metadata = getSiteMetadata()

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  const launcherProjects = getLauncherProjectSources(getAllProjects())

  return (
    <html lang="en" className={`${paperMono.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <link rel="manifest" href={`/manifest.json?v=${faviconVersion}`} />
        <meta name="theme-color" content={HOME_SHOWCASE_CANVAS} suppressHydrationWarning />
        <meta name="color-scheme" content="light" suppressHydrationWarning />

        {telemetryConfig.enableGa && telemetryConfig.gaId && (
          <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="" />
        )}

        {/* Structured Data - Person + Organization Schema for SEO
             All values are static string literals from siteConfig — no user input, safe for JSON.stringify. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getSiteStructuredData()),
          }}
        />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" suppressHydrationWarning />
        <meta name="apple-mobile-web-app-title" content={siteConfig.shortName} />
        <script
          dangerouslySetInnerHTML={{
            __html: homeShowcaseBoot,
          }}
        />
        
        {/* Resource Hints - Optimized for performance */}
        {telemetryConfig.enableSpeedInsights && (
          <link rel="dns-prefetch" href="//vitals.vercel-analytics.com" />
        )}
        {telemetryConfig.enableVercelAnalytics && (
          <link rel="dns-prefetch" href="//analytics.vercel.com" />
        )}
        
        {/* Critical CSS + selection highlight (static strings, no user input) */}
        <style dangerouslySetInnerHTML={{
          __html: `html:root{color-scheme:light;background-color:${HOME_SHOWCASE_CANVAS};scrollbar-gutter:stable}body{margin:0;background-color:var(--background,${HOME_SHOWCASE_CANVAS});line-height:1.5}html[data-home-showcase],html[data-home-showcase] body{color-scheme:light;background-color:${HOME_SHOWCASE_CANVAS}!important}html[data-home-showcase] body{color:${HOME_SHOWCASE_INK}!important}.hero-section{min-height:0}.hero-section h1{line-height:1.2}::selection{background-color:rgba(169,193,255,.25)!important;color:inherit!important}::-moz-selection{background-color:rgba(169,193,255,.25)!important;color:inherit!important}html[data-cards-portfolio],html[data-cards-portfolio] body{color-scheme:dark!important;background-color:#0E0E0D!important;color:#EDEBE6!important}html[data-cards-portfolio] #main-content{padding-top:0!important}html[data-cards-portfolio] .site-intro-loader,html[data-cards-portfolio] [data-site-chrome]{display:none!important}`
        }} />
      </head>
      <body
        suppressHydrationWarning
        className={`${dmSans.className} safe-area-padding text-foreground`}
        style={{
          backgroundColor: 'var(--background)',
        }}
      >
        <DocumentShell />
        <div className="site-intro-loader" aria-hidden="true">
          <LoadingIndicator branded />
        </div>
        <MotionProvider>
          <SoundProvider>
            <HoverSoundCue />
            <TopMeta />
            <SmoothScroll>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-card focus:px-3 focus:py-2 focus:text-foreground"
              >
                Skip to content
              </a>
              <div className="site-shell min-h-screen flex flex-col">
                <main id="main-content" role="main" className="flex-1 pt-14 sm:pt-16">
                  <PageTransition>{children}</PageTransition>
                </main>
                <Footer />
              </div>
              {telemetryConfig.enableSpeedInsights && (
                <SpeedInsights
                  sampleRate={1}
                />
              )}
              {telemetryConfig.enableVercelAnalytics && <Analytics mode="production" />}
              {process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_ENABLE_PERF_MONITOR === 'true' && <PerformanceMonitor />}
              {process.env.NODE_ENV === 'development' && <Agentation />}
              {process.env.NODE_ENV === 'development' && (
                <Script id="sw-dev-reset" strategy="afterInteractive">
                  {`
                    if ('serviceWorker' in navigator) {
                      navigator.serviceWorker.getRegistrations()
                        .then(function(registrations) {
                          return Promise.all(registrations.map(function(registration) {
                            return registration.unregister();
                          }));
                        })
                        .catch(function() {});
                    }

                    if ('caches' in window) {
                      caches.keys()
                        .then(function(cacheNames) {
                          return Promise.all(cacheNames.map(function(cacheName) {
                            return caches.delete(cacheName);
                          }));
                        })
                        .catch(function() {});
                    }
                  `}
                </Script>
              )}

              {/* Google Analytics - deferred to avoid blocking */}
              {telemetryConfig.enableGa && telemetryConfig.gaId && (
                <>
                  <Script
                    src={`https://www.googletagmanager.com/gtag/js?id=${telemetryConfig.gaId}`}
                    strategy="afterInteractive"
                  />
                  <Script id="ga-init" strategy="afterInteractive">
                    {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${telemetryConfig.gaId}');`}
                  </Script>
                </>
              )}

              {/* Service Worker Registration - Deferred for better performance */}
              {process.env.NODE_ENV === 'production' && (
                <Script
                  id="sw-registration"
                  strategy="lazyOnload"
                >
                  {`
                    if ('serviceWorker' in navigator && 'requestIdleCallback' in window) {
                      requestIdleCallback(function() {
                        navigator.serviceWorker.register('/sw.js').catch(function() {});
                      }, { timeout: 5000 });
                    }
                  `}
                </Script>
              )}
            </SmoothScroll>
            <JoyfulLayer projects={launcherProjects} />
            <ScrollToTop />
            <ProgressiveBlur />
          </SoundProvider>
        </MotionProvider>
      </body>
    </html>
  )
}
