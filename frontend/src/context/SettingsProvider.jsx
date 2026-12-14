import React from 'react'
import { SettingsContext } from './settingsContext.js'
import { clickAudio, isMuted, setMuted } from '../utils/SoundPlay.js'
import { DEFAULT_LANG, languages, translations } from '../i18n/translations.js'

const THEME_KEY = 'theme'
const LANG_KEY = 'lang'
const FADE_MS = 220 // keep in sync with the .lang-switching transition in index.css

const isSupported = (code) => languages.some((l) => l.code === code)

function detectLanguage() {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    if (isSupported(saved)) return saved
  } catch {
    // ignore
  }
  const browser = (navigator.language || '').slice(0, 2).toLowerCase()
  return isSupported(browser) ? browser : DEFAULT_LANG
}

const SettingsProvider = ({ children }) => {
  // index.html sets data-theme before first paint, so read it back from there
  const [theme, setTheme] = React.useState(
    () => document.documentElement.dataset.theme || 'dark'
  )
  const [muted, setMutedState] = React.useState(() => isMuted())
  const [lang, setLangState] = React.useState(detectLanguage)
  const langRef = React.useRef(lang)
  const timerRef = React.useRef(null)

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      // ignore
    }
  }, [theme])

  React.useEffect(() => {
    langRef.current = lang
    document.documentElement.lang = lang
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      // ignore
    }
  }, [lang])

  React.useEffect(() => () => clearTimeout(timerRef.current), [])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  const toggleMute = () => {
    const next = !muted
    setMuted(next)
    setMutedState(next)
    if (!next) clickAudio() // tiny confirmation sound when sound comes back on
  }

  // Fade the content out, swap the language while it's invisible, fade back in.
  const setLang = React.useCallback((next) => {
    if (!isSupported(next) || next === langRef.current) return
    clearTimeout(timerRef.current)
    const root = document.documentElement
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      setLangState(next)
      return
    }
    root.classList.add('lang-switching')
    timerRef.current = setTimeout(() => {
      setLangState(next)
      // wait two frames so the new text is painted (still invisible) before fading in
      requestAnimationFrame(() =>
        requestAnimationFrame(() => root.classList.remove('lang-switching'))
      )
    }, FADE_MS)
  }, [])

  const t = React.useCallback(
    (key, vars) => {
      let str = translations[lang]?.[key] ?? translations[DEFAULT_LANG][key] ?? key
      if (vars) {
        Object.entries(vars).forEach(([k, v]) => {
          str = str.replaceAll(`{${k}}`, String(v))
        })
      }
      return str
    },
    [lang]
  )

  return (
    <SettingsContext.Provider value={{ theme, muted, lang, toggleTheme, toggleMute, setLang, t }}>
      {children}
    </SettingsContext.Provider>
  )
}

export default SettingsProvider
