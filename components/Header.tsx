import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 backdrop-blur-md bg-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">📝</span>
            <span className="text-xl font-extrabold text-gray-900">My Blog</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">
              Home
            </Link>
            <Link href="/authors" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">
              Authors
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">
              Categories
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}