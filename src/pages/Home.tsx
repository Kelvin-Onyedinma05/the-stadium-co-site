import Catalog from '../components/Catalog'
import Flagship from '../components/Flagship'
import Hero from '../components/Hero'
import Pillars from '../components/Pillars'
import Ticker from '../components/Ticker'
import { PRODUCTS } from '../data/products'
import { navigate } from '../lib/router'
import { IconArrow } from '../components/Icons'

interface Props {
  onAdd: (productId: string, size: string) => void
  onToast: (text: string) => void
}

export default function Home({ onAdd, onToast }: Props) {
  return (
    <>
      <Hero
        onShop={() => navigate('/shop')}
        onStore={() => document.getElementById('store')?.scrollIntoView({ behavior: 'smooth' })}
      />
      <Ticker />
      <Catalog
        products={PRODUCTS}
        eyebrow="Drop 06 · now live"
        title="The collection"
        blurb="Six signature pieces. Heavyweight fabric, small runs, no restocks — once a size is gone, it's gone."
        action={
          <a
            className="btn btn--outline"
            href="/shop"
            onClick={(e) => {
              e.preventDefault()
              navigate('/shop')
            }}
          >
            Shop all pieces <IconArrow size={15} />
          </a>
        }
        onAdd={onAdd}
      />
      <Pillars />
      <Flagship onToast={onToast} />
    </>
  )
}
