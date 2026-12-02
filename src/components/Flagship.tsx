import { useEffect, useState, type FormEvent } from 'react'
import { IconArrow, IconClock, IconPin, IconInstagram, IconTikTok } from './Icons'

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=2320-A+Henry+Clower+Blvd,+Snellville,+GA+30078'

interface Props {
  onToast: (text: string) => void
}

export default function Flagship({ onToast }: Props) {
  const [open, setOpen] = useState(false)
  const [booked, setBooked] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '2:00 PM' })

  useEffect(() => {
    if (!open) return
    document.body.classList.add('is-locked')
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => {
    setOpen(false)
    setTimeout(() => setBooked(false), 250)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setBooked(true)
    onToast('Styling appointment requested')
  }

  return (
    <section className="flagship" id="store">
      <div className="shell">
        <div className="flagship__grid">
          <div className="flagship__media">
            <img
              src="/images/hero-studio.webp"
              width={1392}
              height={752}
              loading="lazy"
              decoding="async"
              alt="Scarlet flame tracksuit and studded varsity jacket from Drop 06"
            />
            <span className="flagship__open">
              <i /> Open today · 12–8PM
            </span>
          </div>

          <div>
            <span className="eyebrow">The flagship</span>
            <h2 className="display">
              Pull up to
              <br /> the store.
            </h2>
            <p className="flagship__lede">
              Our Snellville flagship is the home base — full size runs of every drop, in-store
              exclusives, styling, and the community that built the brand.
            </p>

            <dl className="info-block">
              <div className="info-row">
                <dt>Address</dt>
                <dd>
                  2320-A Henry Clower Blvd.
                  <span>Snellville, Georgia 30078</span>
                </dd>
              </div>
              <div className="info-row">
                <dt>Hours</dt>
                <dd>
                  Monday – Saturday
                  <span>12:00 PM – 8:00 PM</span>
                </dd>
              </div>
              <div className="info-row">
                <dt>Contact</dt>
                <dd>
                  DM @thestadiumco._
                  <span>Walk-ins welcome · Private styling available</span>
                </dd>
              </div>
            </dl>

            <div className="flagship__cta">
              <a className="btn btn--red" href={MAPS_URL} target="_blank" rel="noreferrer">
                <IconPin size={15} /> Get Directions
              </a>
              <button className="btn btn--outline" onClick={() => setOpen(true)}>
                <IconClock size={14} /> Book Styling
              </button>
            </div>

            <div className="socials">
              <a className="social" href="https://instagram.com/thestadiumco._" target="_blank" rel="noreferrer">
                <IconInstagram size={14} /> @thestadiumco._
              </a>
              <a className="social" href="https://instagram.com/the_stadium_s2e" target="_blank" rel="noreferrer">
                <IconInstagram size={14} /> @the_stadium_s2e
              </a>
              <a className="social" href="https://www.tiktok.com/" target="_blank" rel="noreferrer">
                <IconTikTok size={13} /> TikTok
              </a>
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="overlay overlay--center" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="dialog" role="dialog" aria-modal="true" aria-label="Book a styling appointment">
            <button className="modal__close" onClick={close} aria-label="Close">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>

            {booked ? (
              <div className="dialog__ok">
                <h3>You&apos;re booked in</h3>
                <p className="dialog__sub">
                  We&apos;ll text {form.phone || 'you'} to confirm your styling session on{' '}
                  {form.date || 'your selected date'} at {form.time}. Pull up to 2320-A Henry
                  Clower Blvd. and ask for the S2E stylist.
                </p>
                <div className="store-card">
                  <b>The Stadium Co. Flagship</b>
                  2320-A Henry Clower Blvd., Snellville, GA 30078
                  <br />
                  Mon–Sat · 12PM–8PM
                </div>
                <button className="btn btn--ink btn--block" style={{ marginTop: 14 }} onClick={close}>
                  Done
                </button>
              </div>
            ) : (
              <>
                <span className="eyebrow">Flagship, Snellville GA</span>
                <h3>Book a styling session</h3>
                <p className="dialog__sub">
                  Free 45-minute session. We&apos;ll pull pieces in your size and build fits
                  before you arrive.
                </p>

                <form className="form-grid" onSubmit={submit}>
                  <label>
                    Full name
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jordan Miles"
                    />
                  </label>
                  <label>
                    Phone number
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="(404) 555-0134"
                    />
                  </label>
                  <div className="form-row">
                    <label>
                      Date
                      <input
                        required
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                      />
                    </label>
                    <label>
                      Time
                      <select
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                      >
                        <option>12:00 PM</option>
                        <option>2:00 PM</option>
                        <option>4:00 PM</option>
                        <option>6:00 PM</option>
                      </select>
                    </label>
                  </div>
                  <button className="btn btn--red btn--block" type="submit">
                    Request appointment <IconArrow size={15} />
                  </button>
                </form>

                <div className="store-card">
                  <b>The Stadium Co. Flagship</b>
                  2320-A Henry Clower Blvd., Snellville, GA 30078
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
