import { money } from '../data/products'
import { IconCheck, IconClose } from './Icons'

export interface ReceiptItem {
  name: string
  size: string
  variantLabel: string
  qty: number
  price: number
}

export interface Order {
  id: string
  method: string
  fulfilment: 'ship' | 'pickup'
  items: ReceiptItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  place: string
  eta: string
}

interface Props {
  order: Order
  onClose: () => void
}

export default function Receipt({ order, onClose }: Props) {
  return (
    <div className="overlay overlay--center" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal receipt" role="dialog" aria-modal="true" aria-label="Order confirmed">
        <button className="modal__close" onClick={onClose} aria-label="Close receipt">
          <IconClose size={16} />
        </button>

        <div className="receipt__check">
          <IconCheck size={26} />
        </div>

        <h3>Order Confirmed</h3>
        <p className="receipt__sub">
          You&apos;re in. A confirmation was sent for <b>#{order.id}</b> — paid with {order.method}.
        </p>

        <div className="receipt__panel">
          {order.items.map((item, i) => (
            <div className="receipt__line" key={`${item.name}-${item.size}-${i}`}>
              <span>
                {item.name}
                <small>
                  Size {item.size} · {item.variantLabel} · Qty {item.qty}
                </small>
              </span>
              <span>{money(item.price * item.qty)}</span>
            </div>
          ))}

          <div className="receipt__line">
            <span>Subtotal</span>
            <span>{money(order.subtotal)}</span>
          </div>
          <div className="receipt__line">
            <span>Shipping</span>
            <span>{order.shipping === 0 ? 'Free' : money(order.shipping)}</span>
          </div>
          <div className="receipt__line">
            <span>GA tax</span>
            <span>{money(order.tax)}</span>
          </div>

          <div className="receipt__total">
            <span>Total paid</span>
            <b>{money(order.total)}</b>
          </div>
        </div>

        <div className="receipt__meta">
          <span>
            <b>{order.fulfilment === 'pickup' ? 'Pickup at' : 'Shipping to'}:</b> {order.place}
          </span>
          <span>
            <b>{order.fulfilment === 'pickup' ? 'Ready' : 'Estimated delivery'}:</b> {order.eta}
          </span>
          <span>
            <b>Questions?</b> DM @thestadiumco._ — we answer fast.
          </span>
        </div>

        <button className="btn btn--ink btn--block" onClick={onClose}>
          Keep shopping
        </button>
        <p className="receipt__disclaimer">
          Demo checkout — no payment was taken and no order will ship.
        </p>
      </div>
    </div>
  )
}
