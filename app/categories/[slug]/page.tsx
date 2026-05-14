// app/categories/[slug]/page.tsx
import { getCategory, getPostsByCategory } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import PostCard from '@/components/PostCard'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)
  const color = category.metadata?.color || '#8b5cf6'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/categories" className="text-brand-600 hover:text-brand-700 mb-8 inline-block">
        ← All categories
      </Link>

      <div className="mb-12 pb-8 border-b-4" style={{ borderBottomColor: color }}>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3" style={{ color }}>
          {category.metadata?.name || category.title}
        </h1>
        {category.metadata?.description && (
          <p className="text-xl text-gray-600">{category.metadata.description}</p>
        )}
      </div>

      {posts.length === 0 ? (
        <p className="text-gray-500">No posts in this category yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}