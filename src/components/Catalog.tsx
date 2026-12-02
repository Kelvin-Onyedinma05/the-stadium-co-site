import type { ReactNode } from 'react'
import { FILTERS, type CategoryId, type Product } from '../data/products'
import ProductCard from './ProductCard'

interface Props {
  products: Product[]
  eyebrow: string
  title: string
  blurb: string
  action?: ReactNode
  activeCategory?: CategoryId
  onCategory?: (id: CategoryId) => void
  onAdd: (productId: string, size: string) => void
}

export default function Catalog({
  products,
  eyebrow,
  title,
  blurb,
  action,
  activeCategory,
  onCategory,
  onAdd,
}: Props) {
  return (
    <section className="catalog" id="drops">
      <div className="shell">
        <div className="catalog__top">
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="display">{title}</h2>
          </div>
          <div className="catalog__side">
            <p>{blurb}</p>
            {action && <div className="catalog__action">{action}</div>}
          </div>
        </div>

        {onCategory && (
          <div className="filters-wrap">
            <div className="filters" role="group" aria-label="Filter products">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  className="filter"
                  aria-pressed={activeCategory === f.id}
                  onClick={() => onCategory(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="catalog__count">
              {products.length} {products.length === 1 ? 'piece' : 'pieces'}
            </span>
          </div>
        )}

        <div className="grid">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} onAdd={onAdd} />
          ))}
        </div>
      </div>
    </section>
  )
}
