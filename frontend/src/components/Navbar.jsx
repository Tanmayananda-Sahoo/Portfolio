import { Link } from 'react-router-dom'
import { Moon, Sun, Volume2, VolumeX } from 'lucide-react'
import { useSettings } from '../hooks/useSettings.js'
import { hoverAudio } from '../utils/SoundPlay.js'
import LanguageMenu from './LanguageMenu.jsx'

// Icons show the CURRENT state; the tooltip / aria-label describes the action.
const Navbar = () => {
  const { theme, muted, toggleTheme, toggleMute, t } = useSettings()
  const isDark = theme === 'dark'
  const muteLabel = muted ? t('nav.unmute') : t('nav.mute')
  const themeLabel = isDark ? t('nav.toLight') : t('nav.toDark')

  return (
    <header className="navbar">
      <LanguageMenu />
      <nav className="nav-right">
        <Link to="/" className="nav-text-link" onMouseEnter={hoverAudio}>{t('nav.home')}</Link>
        <Link to="/writeups" className="nav-text-link" onMouseEnter={hoverAudio}>{t('nav.writeups')}</Link>
        <button
          type="button"
          className="nav-btn"
          onClick={toggleMute}
          onMouseEnter={hoverAudio}
          aria-label={muteLabel}
          title={muteLabel}
          aria-pressed={muted}
        >
          {muted ? <VolumeX className="nav-icon" size={18} /> : <Volume2 className="nav-icon" size={18} />}
        </button>
        <button
          type="button"
          className="nav-btn"
          onClick={toggleTheme}
          onMouseEnter={hoverAudio}
          aria-label={themeLabel}
          title={themeLabel}
        >
          {isDark ? <Moon className="nav-icon" size={18} /> : <Sun className="nav-icon" size={18} />}
        </button>
      </nav>
    </header>
  )
}

export default Navbar
