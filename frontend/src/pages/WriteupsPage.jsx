import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import FooterSection from '../components/FooterSection.jsx'
import { hoverAudio } from '../utils/SoundPlay.js'
import { writeups } from '../data/writeups.js'
import { useSettings } from '../hooks/useSettings.js'

const WriteupsPage = () => {
  const { t } = useSettings()
  const platforms = ['all', ...new Set(writeups.map((w) => w.platform).filter(Boolean))]
  const [platform, setPlatform] = React.useState('all')
  const shown = platform === 'all' ? writeups : writeups.filter((w) => w.platform === platform)
  return (
    <>
      <Navbar />
      <div className="home-page">
        <div className="page-content">
          <h4 className="home-page-header">{t('writeups.title')}</h4>
          <p className="home-page-subheader">{t('writeups.pageSub')}</p>
          <div className="home-page-tags-container" style={{ padding: '1rem 0' }}>
            {platforms.map((p) => (
              <button key={p} type="button" onMouseEnter={hoverAudio} onClick={() => setPlatform(p)}
                className={`home-page-tags writeup-filter ${platform === p ? 'active' : ''}`}>{p === 'all' ? t('writeups.all') : p}</button>
            ))}
          </div>
          <div className="work-section-table">
            {shown.map((w) => (
              <Link to={`/writeups/${w.slug}`} key={w.slug} className="writeup-row" onMouseEnter={hoverAudio}>
                <div className="writeup-row-top">
                  <span className="writeup-row-title">{w.title}</span>
                  <span className="year">{w.date}</span>
                </div>
                {w.summary && <p className="writeup-row-summary">{w.summary}</p>}
                <div className="writeup-row-meta">
                  {[w.platform, w.difficulty, ...w.tags].filter(Boolean).map((t) => (
                    <span className="home-page-tags" key={t}>{t}</span>
                  ))}
                </div>
              </Link>
            ))}
            {shown.length === 0 && <p className="work-section-subheader" style={{ padding: '1rem 0' }}>{t('writeups.empty')}</p>}
          </div>
          <FooterSection />
        </div>
      </div>
    </>
  )
}

export default WriteupsPage
