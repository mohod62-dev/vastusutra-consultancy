import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { SITE_CONFIG } from '../../config/site'

interface PageLayoutProps {
  title: string
  description: string
  canonicalPath?: string
  structuredData?: Record<string, unknown>
  children: ReactNode
}

export function PageLayout({
  title,
  description,
  canonicalPath,
  structuredData,
  children,
}: PageLayoutProps) {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
    } else {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [pathname, hash])

  useEffect(() => {
    document.title = title

    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.setAttribute('name', 'description')
      document.head.appendChild(metaDesc)
    }
    metaDesc.setAttribute('content', description)

    const canonicalUrl = `${SITE_CONFIG.domain}${canonicalPath ?? pathname}`
    let linkCanonical = document.querySelector('link[rel="canonical"]')
    if (!linkCanonical) {
      linkCanonical = document.createElement('link')
      linkCanonical.setAttribute('rel', 'canonical')
      document.head.appendChild(linkCanonical)
    }
    linkCanonical.setAttribute('href', canonicalUrl)
  }, [title, description, canonicalPath, pathname])

  const defaultSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.positioning,
    url: SITE_CONFIG.domain,
    areaServed: ['India', 'Worldwide (Online Consultation)'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nagpur',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    availableLanguage: SITE_CONFIG.consultation.languages,
  }

  const schemaPayload = structuredData ?? defaultSchema

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-navy focus:text-white focus:px-4 focus:py-2 focus:rounded-sm"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaPayload) }}
      />
    </div>
  )
}
