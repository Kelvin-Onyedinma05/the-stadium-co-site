import { money, smallImage, FREE_SHIPPING_THRESHOLD, PRODUCTS, type Product } from '../data/products'
import type { CartLine } from '../lib/cart'
import { linePrice } from '../lib/cart'
import { IconBag, IconClose, IconMinus, IconPlus, IconShield } from './Icons'

export type Fulfilment = 'ship' | 'pickup'

interface Props {
  lines: CartLine[]
  fulfilment: Fulfilment
  onFulfilment: (f: Fulfilment) => void
  onQty: (key: string, delta: number) => void
  onRemove: (key: string) => void
  onClose: () => void
  onShop: () => void
  paying: string | null
  onCheckout: (method: string) => void
}

const PAY_METHODS = [
  { id: 'apple', label: 'Apple Pay', cls: 'pay--apple' },
  { id: 'card', label: 'Debit / Credit Card', cls: 'pay--card' },
  { id: 'cash', label: 'Cash App', cls: 'pay--cash' },
  { id: 'zelle', label: 'Zelle', cls: 'pay--zelle' },
]

export default function CartDrawer({
  lines,
  fulfilment,
  onFulfilment,
  onQty,
  onRemove,
  onClose,
  onShop,
  paying,
  onCheckout,
}: Props) {
  const items = lines
    .map((line) => {
      const product = PRODUCTS.find((p) => p.id === line.productId) as Product
      return { line, product }
    })
    .filter((i) => Boolean(i.product))

  const subtotal = items.reduce((sum, i) => sum + linePrice(i.product, i.line.variant) * i.line.qty, 0)
  const shipping = fulfilment === 'pickup' ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 8
  const tax = Math.round(subtotal * 0.07 * 100) / 100
  const total = subtotal + shipping + tax
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <div className="overlay cart-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="cart" role="dialog" aria-modal="true" aria-label="Shopping bag">
        <div className="cart__head">
          <h3>
            Your Bag <span>{lines.reduce((n, l) => n + l.qty, 0)} items</span>
          </h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close bag">
            <IconClose size={17} />
          </button>
        </div>

        {items.length > 0 && (
          <div className="ship-meter">
            <p>
              {fulfilment === 'pickup' ? (
                <>Pickup selected — <b>no shipping charged.</b></>
              ) : remaining > 0 ? (
                <>You&apos;re <b>{money(remaining)}</b> away from free US shipping.</>
              ) : (
                <><b>Free shipping unlocked</b> — nice.</>
              )}
            </p>
            <div className="ship-meter__track">
              <div
                className="ship-meter__fill"
                style={{ width: `${fulfilment === 'pickup' ? 100 : progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="cart__body">
          {items.length === 0 ? (
            <div className="cart__empty">
              <IconBag size={40} strokeWidth={1.2} />
              <h4>Your bag is empty</h4>
              <p>Drop 06 is live — limited runs don&apos;t wait.</p>
              <button className="btn btn--red" onClick={onShop}>
                Shop the drop
              </button>
            </div>
          ) : (
            <>
              <div className="cart__items">
                {items.map(({ line, product }) => (
                  <div className="line" key={line.key}>
                    <div className="line__media">
                      <img
                        src={smallImage(product.image)}
                        width={460}
                        height={619}
                        loading="lazy"
                        decoding="async"
                        alt={product.name}
                      />
                    </div>
                    <div className="line__info">
                      <p className="line__name">{product.name}</p>
                      <span className="line__variant">
                        Size {line.size} ·{' '}
                        {line.variant === 'bundle' ? `Bundle + ${product.addOn.name}` : 'Single piece'}
                      </span>
                      <button className="line__remove" onClick={() => onRemove(line.key)}>
                        Remove
                      </button>
                      <div className="line__row">
                        <div className="stepper">
                          <button onClick={() => onQty(line.key, -1)} aria-label="Decrease quantity">
                            <IconMinus />
                          </button>
                          <span>{line.qty}</span>
                          <button onClick={() => onQty(line.key, 1)} aria-label="Increase quantity">
                            <IconPlus />
                          </button>
                        </div>
                        <span className="line__price">
                          {money(linePrice(product, line.variant) * line.qty)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="fulfil">
                <p className="fulfil__label">Fulfilment</p>
                <div className="segmented" role="group" aria-label="Fulfilment method">
                  <button
                    aria-pressed={fulfilment === 'ship'}
                    onClick={() => onFulfilment('ship')}
                  >
                    Ship to Address
                    <span>{subtotal >= FREE_SHIPPING_THRESHOLD ? 'Free' : '$8 flat'}</span>
                  </button>
                  <button
                    aria-pressed={fulfilment === 'pickup'}
                    onClick={() => onFulfilment('pickup')}
                  >
                    Free Pickup
                    <span>Snellville store</span>
                  </button>
                </div>
                <p className="fulfil__note">
                  {fulfilment === 'pickup'
                    ? '2320-A Henry Clower Blvd., Snellville, GA — ready in about 2 hours, Mon–Sat 12PM–8PM.'
                    : 'Ships from Snellville, GA in 1–2 business days. US delivery in 3–5 days.'}
                </p>
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart__foot">
            <div className="totals">
              <div className="totals__row">
                <span>Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="totals__row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : money(shipping)}</span>
              </div>
              <div className="totals__row">
                <span>Est. GA tax (7%)</span>
                <span>{money(tax)}</span>
              </div>
              <div className="totals__row totals__row--total">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>
            </div>

            <div className="express">
              <p className="express__label">Express checkout</p>
              <div className="pay-grid">
                {PAY_METHODS.map((m) => (
                  <button
                    key={m.id}
                    className={`pay ${m.cls}`}
                    disabled={Boolean(paying)}
                    onClick={() => onCheckout(m.label)}
                  >
                    {paying === m.label ? 'Confirming…' : m.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="cart__secure">
              <IconShield size={12} /> Secure demo checkout · No real payment is processed
            </p>
          </div>
        )}
      </aside>
    </div>
  )
}

