import { getCategories } from '@/lib/cosmic'
import Link from 'next/link'

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
        Categories
      </h1>
      <p className="text-xl text-gray-600 mb-12">Explore posts by category</p>

      {categories.length === 0 ? (
        <p className="text-gray-500">No categories yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const color = cat.metadata?.color || '#8b5cf6'
            return (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="group block bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow border-l-4"
                style={{ borderLeftColor: color }}
              >
                <h2
                  className="text-2xl font-bold mb-2 transition-colors"
                  style={{ color }}
                >
                  {cat.metadata?.name || cat.title}
                </h2>
                {cat.metadata?.description && (
                  <p className="text-gray-600">{cat.metadata.description}</p>
                )}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}