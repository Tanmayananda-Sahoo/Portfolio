import React from 'react'
import { SettingsContext } from './settingsContext.js'
import { clickAudio, isMuted, setMuted } from '../utils/SoundPlay.js'

const THEME_KEY = 'theme'

const SettingsProvider = ({ children }) => {
  // index.html sets data-theme before first paint, so read it back from there
  const [theme, setTheme] = React.useState(
    () => document.documentElement.dataset.theme || 'dark'
  )
  const [muted, setMutedState] = React.useState(() => isMuted())

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      // ignore
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  const toggleMute = () => {
    const next = !muted
    setMuted(next)
    setMutedState(next)
    if (!next) clickAudio() // tiny confirmation sound when sound comes back on
  }

  return (
    <SettingsContext.Provider value={{ theme, muted, toggleTheme, toggleMute }}>
      {children}
    </SettingsContext.Provider>
  )
}

export default SettingsProvider
