import { useState, type MouseEvent } from 'react'
import { money, smallImage, urgencyLabel, type Product } from '../data/products'
import { navigate } from '../lib/router'

interface Props {
  product: Product
  index: number
  onAdd: (productId: string, size: string) => void
}

const productHref = (id: string) => `/product/${id}`

export default function ProductCard({ product, index, onAdd }: Props) {
  const firstAvailable = product.sizes.find((s) => s.stock > 0)?.size ?? product.sizes[0].size
  const [size, setSize] = useState<string>(firstAvailable)
  const [added, setAdded] = useState(false)
  const urgency = urgencyLabel(product)
  const href = productHref(product.id)

  const open = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(href)
  }

  const handleAdd = () => {
    onAdd(product.id, size)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="card" style={{ animationDelay: `${index * 45}ms` }}>
      <div className="card__media">
        <a className="card__media-link" href={href} onClick={open} aria-label={`View ${product.name}`}>
          <img
            src={smallImage(product.image)}
            srcSet={`${smallImage(product.image)} 460w, ${product.image} 880w`}
            sizes="(min-width: 1200px) 300px, (min-width: 900px) 30vw, 46vw"
            width={880}
            height={1184}
            alt={product.name}
            loading={index > 2 ? 'lazy' : 'eager'}
            decoding="async"
          />
        </a>

        <div className="card__tags">
          <span className={`chip chip--${product.tagTone}`}>{product.tag}</span>
          {urgency && <span className="chip chip--stock">{urgency}</span>}
        </div>
      </div>

      <div className="card__body">
        <div className="card__row">
          <h3 className="card__name">
            <a href={href} onClick={open}>
              {product.name}
            </a>
          </h3>
          <span className="card__price">
            {money(product.price)}
            {product.compareAt && <s>{money(product.compareAt)}</s>}
          </span>
        </div>

        <span className="card__color">{product.colorway}</span>

        <div className="sizes" role="group" aria-label={`Select size for ${product.name}`}>
          {product.sizes.map((s) => (
            <button
              key={s.size}
              className="size"
              aria-pressed={size === s.size}
              disabled={s.stock === 0}
              onClick={() => setSize(s.size)}
              title={s.stock === 0 ? 'Sold out' : `${s.stock} in stock`}
            >
              {s.size}
            </button>
          ))}
        </div>

        <button className={`card__add${added ? ' card__add--done' : ''}`} onClick={handleAdd}>
          {added ? 'Added to bag ✓' : 'Add to bag'}
        </button>
      </div>
    </article>
  )
}
