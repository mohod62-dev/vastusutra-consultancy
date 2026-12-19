import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, Clock, ArrowRight, BookOpen } from 'lucide-react'
import { PageLayout } from '../components/layout/PageLayout'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Accordion } from '../components/ui/Accordion'
import { CtaBanner } from '../components/sections/CtaBanner'
import { ARTICLES, ARTICLE_CATEGORIES, type ArticleCategory } from '../data/articles'
import { FAQS } from '../data/faqs'

export function KnowledgeCentrePage() {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<'All' | ArticleCategory>('All')

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.category === selectedCategory
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      return matchesCat && matchesQuery
    })
  }, [query, selectedCategory])

  return (
    <PageLayout
      title="Knowledge Centre | Vastu Shastra Articles & FAQs"
      description="Educational articles on Vastu Shastra fundamentals, the Vastu Purusha Mandala, directional planning, residential, commercial & industrial Vastu, and frequently asked questions."
      canonicalPath="/knowledge-centre"
    >
      <section className="bg-ivory-soft border-b border-sandstone py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Knowledge Centre"
            title="Educational Guides on Vastu Shastra & Spatial Planning"
            subtitle="Clear, grounded reading on Vastu principles, architectural orientation, and preparing for an online or on-site consultation."
          />

          {/* Search Bar */}
          <div className="mt-8 max-w-xl relative">
            <Search
              className="w-4 h-4 text-earth absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles by topic, direction, or keyword..."
              aria-label="Search Knowledge Centre articles"
              className="w-full pl-11 pr-4 py-3 rounded-sm bg-white border border-sandstone text-sm text-charcoal focus:border-gold focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Article Library */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter articles by category">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-2 rounded-sm text-xs font-medium border transition-colors cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-navy text-white border-navy'
                  : 'bg-white text-charcoal border-sandstone hover:border-gold'
              }`}
            >
              All Topics
            </button>
            {ARTICLE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-sm text-xs font-medium border transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-navy text-white border-navy'
                    : 'bg-white text-charcoal border-sandstone hover:border-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="p-10 text-center bg-white border border-sandstone rounded-sm">
              <BookOpen className="w-8 h-8 text-gold mx-auto mb-3" aria-hidden="true" />
              <p className="font-serif text-2xl text-charcoal">No matching articles found</p>
              <p className="mt-1 text-sm text-charcoal-muted">
                Try clearing your search query or selecting another category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group bg-white border border-sandstone rounded-sm overflow-hidden flex flex-col hover:border-gold transition-colors"
                >
                  <div className="aspect-[16/10] bg-sandstone-light overflow-hidden">
                    <img
                      src={article.featuredImage}
                      alt={article.featuredImageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-earth font-semibold">
                      {article.category}
                    </span>
                    <h2 className="mt-2 font-serif text-2xl font-medium text-charcoal group-hover:text-navy transition-colors leading-snug">
                      <Link to={`/knowledge-centre/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
                      {article.excerpt}
                    </p>
                    <div className="mt-auto pt-5 flex items-center justify-between text-xs text-charcoal-muted border-t border-sandstone/60">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                        {article.readingTime}
                      </span>
                      <Link
                        to={`/knowledge-centre/${article.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-navy hover:text-earth"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faqs" className="py-16 sm:py-20 bg-ivory-soft border-t border-sandstone">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Common Questions About Vastu Consultations"
            align="center"
            className="mb-10"
          />
          <Accordion items={FAQS} />
        </div>
      </section>

      <CtaBanner
        title="Have a Question Specific to Your Property?"
        description="Contact VastuSutra Consultants or share your floor plan for personalised guidance."
      />
    </PageLayout>
  )
}
