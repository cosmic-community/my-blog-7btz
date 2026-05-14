import Link from 'next/link'
import { Post } from '@/types'
import CategoryBadge from '@/components/CategoryBadge'

export default function PostCard({ post }: { post: Post }) {
  const author = post.metadata?.author
  const category = post.metadata?.category
  const featuredImage = post.metadata?.featured_image

  return (
    <Link href={`/posts/${post.slug}`} className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
      {featuredImage && (
        <div className="aspect-video overflow-hidden">
          <img
            src={`${featuredImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-6">
        {category && (
          <div className="mb-3">
            <CategoryBadge category={category} />
          </div>
        )}
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors line-clamp-2">
          {post.title}
        </h3>
        {post.metadata?.excerpt && (
          <p className="text-gray-600 text-sm line-clamp-2 mb-4">{post.metadata.excerpt}</p>
        )}
        {author && (
          <p className="text-xs text-gray-500">
            By {author.metadata?.name || author.title}
          </p>
        )}
      </div>
    </Link>
  )
}