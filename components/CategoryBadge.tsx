import { Category } from '@/types'

export default function CategoryBadge({ category }: { category: Category }) {
  const color = category.metadata?.color || '#8b5cf6'
  const name = category.metadata?.name || category.title

  return (
    <span
      className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white"
      style={{ backgroundColor: color }}
    >
      {name}
    </span>
  )
}