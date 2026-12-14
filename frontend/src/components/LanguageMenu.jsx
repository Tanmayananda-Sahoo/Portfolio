import React from 'react'
import { Check } from 'lucide-react'
import { useSettings } from '../hooks/useSettings.js'
import { languages } from '../i18n/translations.js'
import { clickAudio, hoverAudio } from '../utils/SoundPlay.js'

const LanguageMenu = () => {
  const { lang, setLang, t } = useSettings()
  const [open, setOpen] = React.useState(false)
  const wrapRef = React.useRef(null)
  const current = languages.find((l) => l.code === lang) || languages[0]

  // close on outside click or Escape
  React.useEffect(() => {
    if (!open) return
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const choose = (code) => {
    clickAudio()
    setOpen(false)
    setLang(code)
  }

  return (
    <div className="lang-menu" ref={wrapRef}>
      <button
        type="button"
        className="nav-logo lang-btn"
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={hoverAudio}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('nav.language')}
        title={t('nav.language')}
      >
        {current.short}
      </button>
      <div className={`lang-list ${open ? 'open' : ''}`} role="listbox" aria-label={t('nav.language')}>
        {languages.map((l) => (
          <button
            key={l.code}
            type="button"
            role="option"
            lang={l.code}
            aria-selected={l.code === lang}
            tabIndex={open ? 0 : -1}
            className={`lang-option ${l.code === lang ? 'active' : ''}`}
            onMouseEnter={hoverAudio}
            onClick={() => choose(l.code)}
          >
            <span>{l.name}</span>
            {l.code === lang && <Check size={14} aria-hidden="true" />}
          </button>
        ))}
      </div>
    </div>
  )
}

export default LanguageMenu
