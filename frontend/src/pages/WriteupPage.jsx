import React from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Navbar from '../components/Navbar.jsx'
import FooterSection from '../components/FooterSection.jsx'
import { getWriteup } from '../data/writeups.js'
import { useSettings } from '../hooks/useSettings.js'

const WriteupPage = () => {
  const { t } = useSettings()
  const { slug } = useParams()
  const w = getWriteup(slug)
  React.useEffect(() => {
    if (w) document.title = `${w.title} | Tanmayy`
    return () => { document.title = 'Tanmayy' }
  }, [w])
  return (
    <>
      <Navbar />
      <div className="home-page">
        <div className="page-content">
          <Link to="/writeups" className="writeup-all">{t('writeups.back')}</Link>
          {!w ? (
            <p className="work-section-subheader" style={{ paddingTop: '2rem' }}>{t('writeups.notFound')}</p>
          ) : (
            <article>
              <h4 className="home-page-header" style={{ paddingTop: '1rem' }}>{w.title}</h4>
              <div className="home-page-tags-container" style={{ padding: '0.5rem 0 1rem' }}>
                {[w.date, w.platform, w.difficulty, ...w.tags].filter(Boolean).map((t) => (
                  <span className="home-page-tags" key={t}>{t}</span>
                ))}
              </div>
              <div className="writeup-body">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{w.body}</ReactMarkdown>
              </div>
            </article>
          )}
          <FooterSection />
        </div>
      </div>
    </>
  )
}

export default WriteupPage
