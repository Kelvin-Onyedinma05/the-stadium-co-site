import { IconArrow, IconPin } from './Icons'

interface Props {
  onShop: () => void
  onStore: () => void
}

export default function Hero({ onShop, onStore }: Props) {
  return (
    <section className="hero" id="top">
      <div className="hero__frame">
        <img
          className="hero__img"
          src="/images/storefront.webp"
          width={1392}
          height={752}
          fetchPriority="high"
          decoding="async"
          alt="The Stadium Co. flagship showroom in Snellville, Georgia, with red and black tracksuits on rails"
        />
      </div>

      <div className="hero__overlay shell">
        <span className="hero__pill">
          <i /> Open today · 12–8PM
        </span>
        <span className="hero__pill hero__pill--drop">
          <i /> Live drop · 06
        </span>
      </div>

      <div className="hero__shell shell">
        <div className="hero__card">
          <span className="eyebrow">Snellville, GA flagship · @thestadiumco._</span>

          <h1 className="display">
            Where your life
            <br />
            becomes <span>a movie.</span>
          </h1>

          <p className="hero__sub">
            <b>Culture · Fashion · Music · Sports</b> — heavyweight sets, custom varsity outerwear
            and limited street drops. Made in Georgia, worn everywhere.
          </p>

          <div className="hero__cta">
            <button className="btn btn--red" onClick={onShop}>
              Shop Latest Drop <IconArrow size={15} />
            </button>
            <button className="btn btn--outline" onClick={onStore}>
              <IconPin size={14} /> Flagship Store Info
            </button>
          </div>

          <dl className="hero__meta">
            <div>
              <dt>Fabric weight</dt>
              <dd>400 GSM heavy</dd>
            </div>
            <div>
              <dt>Drop status</dt>
              <dd>Live · limited</dd>
            </div>
            <div>
              <dt>Pickup</dt>
              <dd>Free in Snellville</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
