import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import CartDrawer, { type Fulfilment } from './components/CartDrawer'
import Receipt, { type Order } from './components/Receipt'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductPage from './pages/ProductPage'
import { FILTERS, PRODUCTS, SIZES, type CategoryId } from './data/products'
import { navigate, useRoute } from './lib/router'
import {
  CART_KEY,
  FULFILMENT_KEY,
  lineKey,
  linePrice,
  buildLine,
  type CartLine,
  type Variant,
} from './lib/cart'

function readCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((l): l is CartLine => Boolean(l) && typeof l === 'object' && 'productId' in l)
      .filter(
        (l) =>
          PRODUCTS.some((p) => p.id === l.productId) &&
          SIZES.includes(l.size) &&
          (l.variant === 'single' || l.variant === 'bundle') &&
          typeof l.qty === 'number' &&
          l.qty > 0
      )
      .map((l) => ({ ...l, key: lineKey(l.productId, l.size, l.variant), qty: Math.min(9, l.qty) }))
  } catch {
    return []
  }
}

function readFulfilment(): Fulfilment {
  try {
    return localStorage.getItem(FULFILMENT_KEY) === 'pickup' ? 'pickup' : 'ship'
  } catch {
    return 'ship'
  }
}

const round2 = (n: number) => Math.round(n * 100) / 100

export default function App() {
  const route = useRoute()
  const [cartOpen, setCartOpen] = useState(false)
  const [lines, setLines] = useState<CartLine[]>(readCart)
  const [fulfilment, setFulfilment] = useState<Fulfilment>(readFulfilment)
  const [receipt, setReceipt] = useState<Order | null>(null)
  const [paying, setPaying] = useState<string | null>(null)
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)

  const count = lines.reduce((n, l) => n + l.qty, 0)
  const shopCategory: CategoryId =
    route.name === 'shop' && FILTERS.some((f) => f.id === route.category)
      ? (route.category as CategoryId)
      : 'all'
  const product = route.name === 'product' ? PRODUCTS.find((p) => p.id === route.id) : undefined

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(lines))
    } catch {
      /* storage may be unavailable */
    }
  }, [lines])

  useEffect(() => {
    try {
      localStorage.setItem(FULFILMENT_KEY, fulfilment)
    } catch {
      /* storage may be unavailable */
    }
  }, [fulfilment])

  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(id)
  }, [toast])

  const overlayOpen = cartOpen || Boolean(receipt)

  useEffect(() => {
    document.body.classList.toggle('is-locked', overlayOpen)
    return () => document.body.classList.remove('is-locked')
  }, [overlayOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (cartOpen) setCartOpen(false)
      else if (receipt) setReceipt(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cartOpen, receipt])

  const flash = (text: string) => setToast({ id: Date.now(), text })

  const addItem = (productId: string, size: string, variant: Variant = 'single', qty = 1) => {
    const found = PRODUCTS.find((p) => p.id === productId)
    if (!found) return
    const validSize = SIZES.find((s) => s === size) ?? 'M'
    const key = lineKey(productId, validSize, variant)
    setLines((prev) => {
      const existing = prev.find((l) => l.key === key)
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(9, l.qty + qty) } : l))
      }
      return [...prev, buildLine(found, validSize, variant, qty)]
    })
    flash(`${found.name} added to bag`)
  }

  const addAndOpen = (productId: string, size: string, variant: Variant = 'single') => {
    addItem(productId, size, variant)
    setCartOpen(true)
  }

  const changeQty = (key: string, delta: number) => {
    setLines((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, qty: Math.min(9, Math.max(0, l.qty + delta)) } : l))
        .filter((l) => l.qty > 0)
    )
  }

  const checkout = (method: string) => {
    if (!lines.length || paying) return

    const subtotal = round2(
      lines.reduce((sum, l) => {
        const found = PRODUCTS.find((p) => p.id === l.productId)
        return sum + (found ? linePrice(found, l.variant) * l.qty : 0)
      }, 0)
    )
    const shipping = fulfilment === 'pickup' ? 0 : subtotal >= 150 ? 0 : 8
    const tax = round2(subtotal * 0.07)

    const order: Order = {
      id: `S2E-${Math.floor(100000 + Math.random() * 899999)}`,
      method,
      fulfilment,
      items: lines.map((l) => {
        const found = PRODUCTS.find((p) => p.id === l.productId)!
        return {
          name: found.name,
          size: l.size,
          variantLabel: l.variant === 'bundle' ? 'Outfit bundle' : 'Single piece',
          qty: l.qty,
          price: linePrice(found, l.variant),
        }
      }),
      subtotal,
      shipping,
      tax,
      total: round2(subtotal + shipping + tax),
      place:
        fulfilment === 'pickup'
          ? '2320-A Henry Clower Blvd., Snellville, GA 30078'
          : 'Customer address on file',
      eta:
        fulfilment === 'pickup'
          ? 'Ready in about 2 hours (today before 8PM)'
          : '3–5 business days',
    }

    setPaying(method)
    window.setTimeout(() => {
      setPaying(null)
      setReceipt(order)
      setLines([])
      setCartOpen(false)
    }, 900)
  }

  return (
    <>
      <Header
        activeCategory={route.name === 'shop' ? shopCategory : null}
        cartCount={count}
        onCart={() => setCartOpen(true)}
      />

      <main key={route.name === 'product' ? route.id : route.name}>
        {route.name === 'home' && <Home onAdd={addItem} onToast={flash} />}

        {route.name === 'shop' && <Shop category={shopCategory} onAdd={addItem} />}

        {route.name === 'product' &&
          (product ? (
            <ProductPage product={product} onAdd={addAndOpen} />
          ) : (
            <div className="page">
              <div className="shell page-empty">
                <span className="eyebrow">404</span>
                <h1 className="display">Piece not found</h1>
                <p>That drop may have sold through. Browse everything still live.</p>
                <a
                  className="btn btn--red"
                  href="/shop"
                  onClick={(e) => {
                    e.preventDefault()
                    navigate('/shop')
                  }}
                >
                  Shop all pieces
                </a>
              </div>
            </div>
          ))}

        {route.name === 'notfound' && (
          <div className="page">
            <div className="shell page-empty">
              <span className="eyebrow">404</span>
              <h1 className="display">Page not found</h1>
              <p>The link you followed doesn&apos;t exist. The drop is still live though.</p>
              <a
                className="btn btn--red"
                href="/shop"
                onClick={(e) => {
                  e.preventDefault()
                  navigate('/shop')
                }}
              >
                Shop all pieces
              </a>
            </div>
          </div>
        )}
      </main>

      <Footer onToast={flash} />

      {cartOpen && (
        <CartDrawer
          lines={lines}
          fulfilment={fulfilment}
          onFulfilment={setFulfilment}
          onQty={changeQty}
          onRemove={(key) => setLines((prev) => prev.filter((l) => l.key !== key))}
          onClose={() => setCartOpen(false)}
          onShop={() => {
            setCartOpen(false)
            navigate('/shop')
          }}
          paying={paying}
          onCheckout={checkout}
        />
      )}

      {receipt && <Receipt order={receipt} onClose={() => setReceipt(null)} />}

      {toast && (
        <div className="toast" key={toast.id} role="status">
          <i>✓</i>
          <span>{toast.text}</span>
        </div>
      )}
    </>
  )
}
