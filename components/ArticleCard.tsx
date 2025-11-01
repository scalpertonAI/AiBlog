import Link from 'next/link'
import { Article } from '@/data/articles'
import { FiClock, FiCalendar } from 'react-icons/fi'

interface ArticleCardProps {
  article: Article
  featured?: boolean
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  return (
    <Link href={`/article/${article.id}`}>
      <div className={`card-hover bg-dark-lighter rounded-xl overflow-hidden border border-gray-800 ${featured ? 'md:col-span-2' : ''}`}>
        <div className="relative h-48 overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
              {article.category}
            </span>
          </div>
        </div>
        <div className="p-6">
          <h3 className={`font-bold text-white mb-2 line-clamp-2 ${featured ? 'text-2xl' : 'text-xl'}`}>
            {article.title}
          </h3>
          <p className="text-gray-400 mb-4 line-clamp-2">
            {article.excerpt}
          </p>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center space-x-4">
              <span className="flex items-center">
                <FiCalendar className="mr-1" />
                {article.date}
              </span>
              <span className="flex items-center">
                <FiClock className="mr-1" />
                {article.readTime}
              </span>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {article.tags.map((tag, index) => (
              <span key={index} className="text-xs bg-dark px-2 py-1 rounded text-accent">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
