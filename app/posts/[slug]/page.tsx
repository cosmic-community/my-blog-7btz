// app/posts/[slug]/page.tsx
import { getPost } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import CategoryBadge from '@/components/CategoryBadge'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const author = post.metadata?.author
  const category = post.metadata?.category
  const publishedDate = post.metadata?.published_date

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/" className="text-brand-600 hover:text-brand-700 mb-8 inline-block">
        ← Back to all posts
      </Link>

      {category && (
        <div className="mb-4">
          <Link href={`/categories/${category.slug}`}>
            <CategoryBadge category={category} />
          </Link>
        </div>
      )}

      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
        {post.title}
      </h1>

      {post.metadata?.excerpt && (
        <p className="text-xl text-gray-600 mb-8">{post.metadata.excerpt}</p>
      )}

      <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-200">
        {author && (
          <Link href={`/authors/${author.slug}`} className="flex items-center gap-3 group">
            {author.metadata?.profile_photo && (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                alt={author.metadata?.name || author.title}
                className="w-12 h-12 rounded-full object-cover"
              />
            )}
            <div>
              <p className="font-medium text-gray-900 group-hover:text-brand-600 transition-colors">
                {author.metadata?.name || author.title}
              </p>
              {publishedDate && (
                <p className="text-sm text-gray-500">
                  {new Date(publishedDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              )}
            </div>
          </Link>
        )}
      </div>

      {post.metadata?.featured_image && (
        <img
          src={`${post.metadata.featured_image.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
          alt={post.title}
          className="w-full rounded-2xl mb-12 shadow-lg"
        />
      )}

      {post.metadata?.content && (
        <div
          className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-brand-600"
          dangerouslySetInnerHTML={{ __html: post.metadata.content }}
        />
      )}

      {post.metadata?.tags && (
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-2">Tags:</p>
          <div className="flex flex-wrap gap-2">
            {post.metadata.tags.split(',').map((tag, idx) => (
              <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                {tag.trim()}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}