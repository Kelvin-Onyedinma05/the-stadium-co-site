const ITEMS = [
  'Street 2 Elite',
  'Snellville, Georgia',
  'Heavyweight Only',
  'Culture · Fashion · Music · Sports',
  'Limited Runs — No Restocks',
]

function Group() {
  return (
    <div className="ticker__group" aria-hidden="true">
      {ITEMS.map((item) => (
        <span className="ticker__item" key={item}>
          {item}
        </span>
      ))}
    </div>
  )
}

export default function Ticker() {
  return (
    <div className="ticker">
      <div className="ticker__track">
        <Group />
        <Group />
      </div>
    </div>
  )
}
