import { getArticleById, getAllArticles } from '@/data/articles'
import { notFound } from 'next/navigation'
import ShareButtons from '@/components/ShareButtons'
import ArticleCard from '@/components/ArticleCard'
import Newsletter from '@/components/Newsletter'
import { FiCalendar, FiClock, FiUser } from 'react-icons/fi'

export async function generateStaticParams() {
  const articles = getAllArticles()
  return articles.map((article) => ({
    id: article.id,
  }))
}

export default function ArticlePage({ params }: { params: { id: string } }) {
  const article = getArticleById(params.id)

  if (!article) {
    notFound()
  }

  const allArticles = getAllArticles()
  const relatedArticles = allArticles
    .filter(a => a.id !== article.id)
    .slice(0, 3)

  return (
    <div className="min-h-screen">
      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Badge */}
        <div className="mb-6">
          <span className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold">
            {article.category}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
          {article.title}
        </h1>

        {/* Excerpt */}
        <p className="text-xl text-gray-400 mb-8">
          {article.excerpt}
        </p>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-6 text-gray-400 mb-8 pb-8 border-b border-gray-800">
          <div className="flex items-center">
            <FiUser className="mr-2" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center">
            <FiCalendar className="mr-2" />
            <span>{article.date}</span>
          </div>
          <div className="flex items-center">
            <FiClock className="mr-2" />
            <span>{article.readTime}</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mb-8 rounded-xl overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-auto"
          />
        </div>

        {/* Article Content */}
        <div className="article-content prose prose-invert max-w-none mb-12">
          {article.content.split('\n').map((paragraph, index) => {
            if (paragraph.trim().startsWith('# ')) {
              return (
                <h1 key={index} className="text-3xl font-bold text-white mt-8 mb-4">
                  {paragraph.replace('# ', '')}
                </h1>
              )
            } else if (paragraph.trim().startsWith('## ')) {
              return (
                <h2 key={index} className="text-2xl font-bold text-white mt-8 mb-4">
                  {paragraph.replace('## ', '')}
                </h2>
              )
            } else if (paragraph.trim().startsWith('### ')) {
              return (
                <h3 key={index} className="text-xl font-semibold text-white mt-6 mb-3">
                  {paragraph.replace('### ', '')}
                </h3>
              )
            } else if (paragraph.trim().startsWith('```')) {
              return null // Skip code fence markers
            } else if (paragraph.trim().startsWith('**') && paragraph.trim().endsWith('**')) {
              return (
                <p key={index} className="text-white font-semibold mb-4">
                  {paragraph.replace(/\*\*/g, '')}
                </p>
              )
            } else if (paragraph.trim().startsWith('- ')) {
              return (
                <li key={index} className="ml-6 mb-2 text-gray-300">
                  {paragraph.replace('- ', '').replace(/\*\*/g, '')}
                </li>
              )
            } else if (paragraph.trim()) {
              return (
                <p key={index} className="mb-4 text-gray-300" dangerouslySetInnerHTML={{
                  __html: paragraph
                    .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-white">$1</strong>')
                    .replace(/`([^`]+)`/g, '<code class="bg-dark-lighter px-2 py-1 rounded text-accent">$1</code>')
                }} />
              )
            }
            return null
          })}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {article.tags.map((tag, index) => (
            <span key={index} className="bg-dark-lighter border border-gray-800 px-4 py-2 rounded-full text-accent text-sm">
              #{tag}
            </span>
          ))}
        </div>

        {/* Share Buttons */}
        <div className="py-8 border-y border-gray-800">
          <ShareButtons title={article.title} url={`/article/${article.id}`} />
        </div>
      </article>

      {/* Newsletter CTA */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <Newsletter />
      </div>

      {/* Related Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-2xl font-bold text-white mb-6">You Might Also Like</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </div>
  )
}
