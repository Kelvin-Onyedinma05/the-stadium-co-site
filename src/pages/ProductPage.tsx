import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import { money, PRODUCTS, urgencyLabel, type Product } from '../data/products'
import { lineCompareAt, linePrice, type Variant } from '../lib/cart'
import { navigate } from '../lib/router'
import { IconBag, IconPin, IconShield } from '../components/Icons'

interface Props {
  product: Product
  onAdd: (productId: string, size: string, variant: Variant) => void
}

export default function ProductPage({ product, onAdd }: Props) {
  const firstAvailable = product.sizes.find((s) => s.stock > 0)?.size ?? product.sizes[0].size
  const [size, setSize] = useState<string>(firstAvailable)
  const [variant, setVariant] = useState<Variant>('single')

  const selected = product.sizes.find((s) => s.size === size) ?? product.sizes[0]
  const price = linePrice(product, variant)
  const compareAt = lineCompareAt(product, variant)
  const bundleSave = lineCompareAt(product, 'bundle') - linePrice(product, 'bundle')
  const urgency = urgencyLabel(product)
  const soldOut = selected.stock === 0

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categories.some((c) => product.categories.includes(c))
  ).slice(0, 3)

  return (
    <div className="page pdp">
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
          <a
            href="/shop"
            onClick={(e) => {
              e.preventDefault()
              navigate('/shop')
            }}
          >
            Shop
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="pdp__grid">
          <div className="pdp__media">
            <img
              src={product.image}
              width={880}
              height={1184}
              fetchPriority="high"
              decoding="async"
              alt={product.name}
            />
            <span className={`chip chip--${product.tagTone} pdp__tag`}>{product.tag}</span>
          </div>

          <div className="pdp__info">
            <span className="eyebrow eyebrow--plain">{product.colorway}</span>
            <h1 className="display">{product.name}</h1>

            <div className="pdp__price">
              <strong>{money(price)}</strong>
              {compareAt > price && <s>{money(compareAt)}</s>}
              <span className="pdp__save">
                {variant === 'bundle' ? `Bundle saves ${money(bundleSave)}` : 'Free US shipping $150+'}
              </span>
            </div>

            <p className="pdp__blurb">{product.blurb}</p>

            <div className="field">
              <div className="field__label">
                <span>Select size</span>
                <span className={soldOut ? 'pdp__stock pdp__stock--low' : 'pdp__stock'}>
                  {soldOut ? 'Sold out' : `${selected.stock} in stock · Size ${size}`}
                </span>
              </div>
              <div className="size-grid">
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
            </div>

            <div className="field">
              <div className="field__label">
                <span>How do you want it?</span>
              </div>
              <div className="variant">
                <button
                  type="button"
                  className="variant__opt"
                  aria-pressed={variant === 'single'}
                  onClick={() => setVariant('single')}
                >
                  <span className="variant__radio" />
                  <span className="variant__text">
                    <strong>Single piece</strong>
                    <span>{product.name}</span>
                  </span>
                  <span className="variant__price">{money(product.price)}</span>
                </button>
                <button
                  type="button"
                  className="variant__opt"
                  aria-pressed={variant === 'bundle'}
                  onClick={() => setVariant('bundle')}
                >
                  <span className="variant__radio" />
                  <span className="variant__text">
                    <strong>Complete outfit bundle</strong>
                    <span>Add the {product.addOn.name}</span>
                    <span className="variant__save">You save {money(bundleSave)}</span>
                  </span>
                  <span className="variant__price">{money(linePrice(product, 'bundle'))}</span>
                </button>
              </div>
            </div>

            <button
              className="btn btn--red btn--block pdp__add"
              disabled={soldOut}
              onClick={() => onAdd(product.id, size, variant)}
            >
              <IconBag size={17} />
              {soldOut ? 'Sold out' : `Add to bag — ${money(price)}`}
            </button>

            {urgency && <p className="pdp__urgency">{urgency}</p>}

            <ul className="pdp__assurances">
              <li>
                <IconPin size={15} /> Free pickup at the Snellville flagship — ready in about 2 hours
              </li>
              <li>
                <IconShield size={15} /> 30-day returns on unworn pieces, tags attached
              </li>
            </ul>

            <div className="pdp__block">
              <h2>Details</h2>
              <ul className="spec-list">
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <div className="spec-tags">
                {product.specs.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="pdp__related">
          <div className="shell">
            <span className="eyebrow">Complete the fit</span>
            <h2 className="display">More from the drop</h2>
            <div className="grid">
              {related.map((p, i) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  index={i}
                  onAdd={(productId, size) => onAdd(productId, size, 'single')}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
