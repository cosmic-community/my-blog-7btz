import { getPosts, getCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import CategoryBadge from '@/components/CategoryBadge'
import Link from 'next/link'

export default async function HomePage() {
  const posts = await getPosts()
  const categories = await getCategories()

  const featuredPost = posts[0]
  const otherPosts = posts.slice(1)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <section className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Welcome to <span className="text-brand-600">My Blog</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Stories, ideas, and inspiration from a creative mind. Explore posts across various topics.
        </p>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse Categories</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <Link key={cat.id} href={`/categories/${cat.slug}`}>
                <CategoryBadge category={cat} />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Post */}
      {featuredPost && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Post</h2>
          <Link href={`/posts/${featuredPost.slug}`} className="group block">
            <article className="grid md:grid-cols-2 gap-8 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
              {featuredPost.metadata?.featured_image && (
                <div className="aspect-video md:aspect-auto overflow-hidden">
                  <img
                    src={`${featuredPost.metadata.featured_image.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-8 flex flex-col justify-center">
                {featuredPost.metadata?.category && (
                  <div className="mb-4">
                    <CategoryBadge category={featuredPost.metadata.category} />
                  </div>
                )}
                <h3 className="text-3xl font-bold text-gray-900 mb-3 group-hover:text-brand-600 transition-colors">
                  {featuredPost.title}
                </h3>
                {featuredPost.metadata?.excerpt && (
                  <p className="text-gray-600 mb-4">{featuredPost.metadata.excerpt}</p>
                )}
                {featuredPost.metadata?.author && (
                  <p className="text-sm text-gray-500">
                    By {featuredPost.metadata.author.metadata?.name || featuredPost.metadata.author.title}
                  </p>
                )}
              </div>
            </article>
          </Link>
        </section>
      )}

      {/* Other Posts */}
      {otherPosts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest Posts</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {posts.length === 0 && (
        <p className="text-center text-gray-500">No posts yet. Check back soon!</p>
      )}
    </div>
  )
}