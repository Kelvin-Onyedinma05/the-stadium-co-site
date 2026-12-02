import type { Product, Size } from '../data/products'

export type Variant = 'single' | 'bundle'

export interface CartLine {
  key: string
  productId: string
  size: Size
  variant: Variant
  qty: number
}

export const CART_KEY = 'stadiumco-cart-v1'
export const FULFILMENT_KEY = 'stadiumco-fulfilment-v1'

export const linePrice = (product: Product, variant: Variant) =>
  variant === 'bundle' ? product.price + product.addOn.price : product.price

export const lineCompareAt = (product: Product, variant: Variant) =>
  variant === 'bundle'
    ? (product.compareAt ?? product.price) + product.addOn.compareAt
    : (product.compareAt ?? product.price)

export const lineKey = (productId: string, size: Size, variant: Variant) =>
  `${productId}__${size}__${variant}`

export const buildLine = (
  product: Product,
  size: Size,
  variant: Variant,
  qty = 1
): CartLine => ({
  key: lineKey(product.id, size, variant),
  productId: product.id,
  size,
  variant,
  qty,
})
