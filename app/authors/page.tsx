import { getAuthors } from '@/lib/cosmic'
import Link from 'next/link'

export default async function AuthorsPage() {
  const authors = await getAuthors()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
        Our Authors
      </h1>
      <p className="text-xl text-gray-600 mb-12">Meet the creative minds behind our content</p>

      {authors.length === 0 ? (
        <p className="text-gray-500">No authors yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {authors.map((author) => (
            <Link
              key={author.id}
              href={`/authors/${author.slug}`}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-shadow text-center"
            >
              {author.metadata?.profile_photo && (
                <img
                  src={`${author.metadata.profile_photo.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
                  alt={author.metadata?.name || author.title}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
              )}
              <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors">
                {author.metadata?.name || author.title}
              </h2>
              {author.metadata?.bio && (
                <p className="text-gray-600 text-sm line-clamp-3">{author.metadata.bio}</p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}