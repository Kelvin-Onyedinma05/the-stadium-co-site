import Catalog from '../components/Catalog'
import { FILTERS, PRODUCTS, type CategoryId } from '../data/products'
import { navigate } from '../lib/router'

interface Props {
  category: CategoryId
  onAdd: (productId: string, size: string) => void
}

export default function Shop({ category, onAdd }: Props) {
  const active = FILTERS.some((f) => f.id === category) ? category : 'all'
  const products = active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.categories.includes(active))

  return (
    <div className="page">
      <div className="shell">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              navigate('/')
            }}
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Shop</span>
        </nav>
      </div>

      <Catalog
        products={products}
        eyebrow="Drop 06 · now live"
        title="Every piece"
        blurb="Heavyweight fabric, small runs, no restocks. Filter by category to find your fit."
        activeCategory={active}
        onCategory={(id) => navigate(id === 'all' ? '/shop' : `/shop?c=${id}`)}
        onAdd={onAdd}
      />
    </div>
  )
}
