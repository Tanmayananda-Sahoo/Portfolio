import { Link } from 'react-router-dom'
import { hoverAudio } from '../utils/SoundPlay.js'
import { writeups } from '../data/writeups.js'
import { useSettings } from '../hooks/useSettings.js'

const WriteupsSection = ({ limit = 5 }) => {
  const { t } = useSettings()
  const items = writeups.slice(0, limit)
  if (items.length === 0) return null
  return (
    <div className='work-section'>
      <div className="work-section-top">
        <div className="work-section-header"><p>{t('writeups.title')}</p></div>
        <div className="work-section-sub-header">
          <p className="work-section-subheader">{t('writeups.sub')}</p>
        </div>
      </div>
      <div className="work-section-table">
        {items.map((w) => (
          <div className="work-section-column" key={w.slug}>
            <div className="year"><p>{w.year}</p></div>
            <div className="project-name">
              <Link to={`/writeups/${w.slug}`} onMouseEnter={hoverAudio} className="writeup-link">{w.title}</Link>
            </div>
            <div className="status"><span className="status-links">{w.platform}{w.difficulty ? ` · ${w.difficulty}` : ''}</span></div>
          </div>
        ))}
      </div>
      {writeups.length > limit && (
        <Link to="/writeups" className="writeup-all" onMouseEnter={hoverAudio}>{t('writeups.viewAll', { n: writeups.length })}</Link>
      )}
    </div>
  )
}

export default WriteupsSection
