import { Link } from 'react-router-dom'
import { Flag } from 'lucide-react'
import { hoverAudio } from '../utils/SoundPlay.js'
import { writeups } from '../data/writeups.js'
import { useSettings } from '../hooks/useSettings.js'
import Stamp from './Stamp.jsx'
import SectionHead from './SectionHead.jsx'
import Card from './Card.jsx'

const WriteupsSection = ({ limit = 3 }) => {
  const { t } = useSettings()
  const items = writeups.slice(0, limit)
  return (
    <section className="work-section">
      <SectionHead
        stamp={<Stamp icon={Flag} tone="rust" number="02" tilt={3} />}
        title={t('writeups.title')}
        sub={t('writeups.sub')}
      />
      {items.length === 0 ? (
        <div className="card card-empty">{t('writeups.soon')}</div>
      ) : (
        <div className="card-list">
          {items.map((w) => (
            <Card
              key={w.slug}
              to={`/writeups/${w.slug}`}
              title={w.title}
              tag={w.platform}
              body={w.summary}
              foot={<span>{[w.date, w.difficulty, ...w.tags].filter(Boolean).join(' · ')}</span>}
            />
          ))}
        </div>
      )}
      {writeups.length > limit && (
        <Link to="/writeups" className="writeup-all" onMouseEnter={hoverAudio}>
          {t('writeups.viewAll', { n: writeups.length })}
        </Link>
      )}
    </section>
  )
}

export default WriteupsSection
