import { skills } from '../data/content'

function Row({ items }) {
  return (
    <div className="marquee-row">
      {items.map((item) => (
        <span className="marquee-item" key={item}>
          {item}
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <Row items={skills} />
        <Row items={skills} />
      </div>
    </div>
  )
}
