const PILLARS = [
  {
    num: '01',
    title: 'Culture',
    copy: 'Clothing for the people and places that raised us. Everything starts in the community.',
  },
  {
    num: '02',
    title: 'Fashion',
    copy: 'Heavyweight construction, custom graphics, and pieces you will not see on everybody.',
  },
  {
    num: '03',
    title: 'Music',
    copy: 'Built around the soundtrack — artists, studio sessions, and the energy of the drop.',
  },
  {
    num: '04',
    title: 'Sports',
    copy: 'Varsity roots, athletic cuts. Street 2 Elite is a team, not a slogan.',
  },
]

export default function Pillars() {
  return (
    <section className="pillars" aria-label="The four pillars">
      <div className="shell">
        <div className="pillars__head">
          <span className="eyebrow">What we stand on</span>
          <h2 className="display">
            Culture first,
            <br />
            always.
          </h2>
        </div>

        <div className="pillars__grid">
          {PILLARS.map((p) => (
            <article className="pillar" key={p.title}>
              <span className="pillar__num">{p.num}</span>
              <h3>{p.title}</h3>
              <p>{p.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
