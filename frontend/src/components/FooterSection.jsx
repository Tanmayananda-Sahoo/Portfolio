import React from 'react'
import { clickAudio, hoverAudio } from '../utils/SoundPlay.js'
import { useSettings } from '../hooks/useSettings.js'
import Rich from './Rich.jsx'

const socials = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/tanmayananda-sahoo', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={0.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M8 11v5" />
              <path d="M8 8v.01" />
              <path d="M12 16v-5" />
              <path d="M16 16v-3a2 2 0 1 0 -4 0" />
              <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10" />
            </svg>
  ) },
  { label: 'GitHub', href: 'https://github.com/Tanmayananda-Sahoo', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={0.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" />
            </svg>
  ) },
  { label: 'Email', href: 'mailto:boyvector06@gmail.com?subject=Portfolio Inquiry&body=Hi Tanmay,%0A%0AI came across your portfolio...', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={0.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" />
              <path d="M3 7l9 6l9 -6" />
            </svg>
  ) },
  { label: 'WhatsApp', href: 'https://wa.me/9078959940?text=Hi%20Tanmay,%20I%20visited%20your%20portfolio!', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={0.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
              <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
            </svg>
  ) },
  { label: 'LeetCode', href: 'https://leetcode.com/u/Tanmayananda_Sahoo/', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={0.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M12 13h7.5" />
              <path d="M9.424 7.268l4.999 -4.999" />
              <path d="M16.633 16.644l-2.402 2.415a3.189 3.189 0 0 1 -4.524 0l-3.77 -3.787a3.223 3.223 0 0 1 0 -4.544l3.77 -3.787a3.189 3.189 0 0 1 4.524 0l2.302 2.313" />
            </svg>
  ) },
]

const FooterSection = () => {
  const { t } = useSettings()
  const [currentTime, setCurrentTime] = React.useState(() => new Date().toLocaleTimeString('en-IN'))

  React.useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString('en-IN')), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <footer className="footer-section">
      <div className="time">{t('footer.prefix')}<span className="strong">{currentTime}</span>{t('footer.suffix')}</div>
      <p className="footer-text">
        <Rich text={t('footer.text')} emClass="" /><br />
        {t('footer.text2')}
      </p>
      <div className="social-medias">
        {socials.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-media-icons"
            title={label}
            aria-label={label}
            onMouseEnter={hoverAudio}
            onClick={clickAudio}
          >
            {icon}
          </a>
        ))}
      </div>
    </footer>
  )
}

export default FooterSection
