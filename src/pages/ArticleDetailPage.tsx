import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, User, Share2, Check } from 'lucide-react'
import { useState } from 'react'
import { PageLayout } from '../components/layout/PageLayout'
import { Button } from '../components/ui/Button'
import { CtaBanner } from '../components/sections/CtaBanner'
import { ARTICLES } from '../data/articles'
import { SITE_CONFIG } from '../config/site'

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const article = ARTICLES.find((a) => a.slug === slug)
  const [copied, setCopied] = useState(false)

  if (!article) {
    return (
      <PageLayout
        title="Article Not Found | VastuSutra Consultants"
        description="The requested article could not be found."
      >
        <section className="py-24 max-w-3xl mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl text-charcoal">Article Not Found</h1>
          <div className="mt-8">
            <Button to="/knowledge-centre" variant="primary">
              Back to Knowledge Centre
            </Button>
          </div>
        </section>
      </PageLayout>
    )
  }

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2)
  const shareUrl = `${SITE_CONFIG.domain}/knowledge-centre/${article.slug}`

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
    },
    mainEntityOfPage: shareUrl,
  }

  function handleCopyLink() {
    navigator.clipboard?.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <PageLayout
      title={`${article.title} | VastuSutra Knowledge Centre`}
      description={article.excerpt}
      canonicalPath={`/knowledge-centre/${article.slug}`}
      structuredData={articleSchema}
    >
      <article className="bg-ivory">
        <header className="bg-ivory-soft border-b border-sandstone py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/knowledge-centre"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-earth hover:text-navy mb-6"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Knowledge Centre</span>
            </Link>

            <span className="block text-xs uppercase tracking-[0.18em] text-gold font-semibold">
              {article.category}
            </span>
            <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-charcoal leading-[1.12]">
              {article.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-charcoal-muted">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>{article.author}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>{article.readingTime}</span>
              </span>
              <span>{article.publishedLabel}</span>
            </div>
          </div>
        </header>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="aspect-[16/9] rounded-sm overflow-hidden border border-sandstone mb-10 bg-sandstone-light">
            <img
              src={article.featuredImage}
              alt={article.featuredImageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Table of Contents + Share Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="p-5 bg-white border border-sandstone rounded-sm lg:sticky lg:top-28">
                <h2 className="font-serif text-xl font-medium text-navy mb-3">
                  Table of Contents
                </h2>
                <ul className="space-y-2 text-sm">
                  {article.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="text-charcoal-muted hover:text-navy transition-colors"
                      >
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-sandstone/70">
                  <h3 className="text-xs uppercase tracking-[0.16em] text-earth font-semibold mb-3 flex items-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                    <span>Share Article</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(`${article.title} - ${shareUrl}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-sm bg-ivory-soft border border-sandstone text-xs font-medium text-charcoal hover:border-gold"
                    >
                      WhatsApp
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-sm bg-ivory-soft border border-sandstone text-xs font-medium text-charcoal hover:border-gold"
                    >
                      LinkedIn
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-ivory-soft border border-sandstone text-xs font-medium text-charcoal hover:border-gold cursor-pointer"
                    >
                      {copied && <Check className="w-3 h-3 text-sage" aria-hidden="true" />}
                      <span>{copied ? 'Copied' : 'Copy Link'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Article Body */}
            <div className="lg:col-span-8 space-y-8">
              <p className="text-lg text-charcoal leading-relaxed font-medium">
                {article.excerpt}
              </p>

              {article.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="scroll-mt-28 space-y-4">
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p) => (
                    <p key={p} className="text-base text-charcoal-muted leading-relaxed">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-16 pt-12 border-t border-sandstone">
            <h2 className="font-serif text-3xl font-medium text-charcoal mb-6">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/knowledge-centre/${rel.slug}`}
                  className="p-6 bg-white border border-sandstone rounded-sm hover:border-gold transition-colors"
                >
                  <span className="text-[11px] uppercase tracking-[0.16em] text-earth font-semibold">
                    {rel.category}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-navy">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal-muted">{rel.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CtaBanner
        title="Ready to Discuss Your Space?"
        description="Book an online or personal consultation with VastuSutra Consultants."
      />
    </PageLayout>
  )
}
