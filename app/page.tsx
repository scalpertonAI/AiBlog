import { getAllArticles } from '@/data/articles'
import ArticleCard from '@/components/ArticleCard'
import Newsletter from '@/components/Newsletter'
import { FiTrendingUp, FiZap } from 'react-icons/fi'

export default function Home() {
  const articles = getAllArticles()
  const featuredArticle = articles[0]
  const otherArticles = articles.slice(1)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-dark via-dark-lighter to-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-primary/20 border border-primary px-4 py-2 rounded-full mb-6">
              <FiZap className="text-primary" />
              <span className="text-sm text-primary font-semibold">Latest AI Insights</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              <span className="gradient-text">AI Insider</span>
              <br />
              <span className="text-white">For Gen Z</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              Your go-to source for AI trends, tools, and insights that actually matter.
              No boring corporate speak. Just real talk about artificial intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="mb-12">
          <div className="flex items-center space-x-2 mb-6">
            <FiTrendingUp className="text-accent w-6 h-6" />
            <h2 className="text-2xl font-bold text-white">Featured Article</h2>
          </div>
          <ArticleCard article={featuredArticle} featured />
        </div>
      </section>

      {/* Latest Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-2xl font-bold text-white mb-6">Latest Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <Newsletter />
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-2xl font-bold text-white mb-6">Popular Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {['AI Tools', 'Machine Learning', 'ChatGPT', 'AI Art', 'Future Tech'].map((category, index) => (
            <div key={index} className="bg-dark-lighter border border-gray-800 rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
              <h3 className="text-white font-semibold">{category}</h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
