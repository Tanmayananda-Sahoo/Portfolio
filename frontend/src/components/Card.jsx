import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { clickAudio, hoverAudio } from '../utils/SoundPlay.js'

// One card for both projects (external `href`) and writeups (internal `to`).
const Card = ({ href, to, title, tag, bullets, body, foot }) => {
  const inner = (
    <>
      <div className="card-head">
        <h3 className="card-title">{title}</h3>
        {tag && <span className="card-tag">{tag}</span>}
        <ArrowUpRight className="card-arrow" size={18} aria-hidden="true" />
      </div>
      {bullets && (
        <ul className="card-bullets">
          {bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
      )}
      {body && <p className="card-body">{body}</p>}
      {foot && <div className="card-foot">{foot}</div>}
    </>
  )
  const shared = { className: 'card', onMouseEnter: hoverAudio, onClick: clickAudio }
  return to
    ? <Link to={to} {...shared}>{inner}</Link>
    : <a href={href} target="_blank" rel="noopener noreferrer" {...shared}>{inner}</a>
}

export default Card
