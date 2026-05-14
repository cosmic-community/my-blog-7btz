// app/authors/[slug]/page.tsx
import { getAuthor, getPostsByAuthor } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import PostCard from '@/components/PostCard'

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthor(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/authors" className="text-brand-600 hover:text-brand-700 mb-8 inline-block">
        ← All authors
      </Link>

      <div className="bg-white rounded-2xl p-8 shadow-sm mb-12 text-center">
        {author.metadata?.profile_photo && (
          <img
            src={`${author.metadata.profile_photo.imgix_url}?w=320&h=320&fit=crop&auto=format,compress`}
            alt={author.metadata?.name || author.title}
            className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
          />
        )}
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
          {author.metadata?.name || author.title}
        </h1>
        {author.metadata?.bio && (
          <p className="text-gray-600 max-w-2xl mx-auto mb-4">{author.metadata.bio}</p>
        )}
        {author.metadata?.email && (
          <a href={`mailto:${author.metadata.email}`} className="text-brand-600 hover:text-brand-700">
            {author.metadata.email}
          </a>
        )}
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Posts by {author.metadata?.name || author.title}</h2>
      {posts.length === 0 ? (
        <p className="text-gray-500">No posts yet.</p>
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