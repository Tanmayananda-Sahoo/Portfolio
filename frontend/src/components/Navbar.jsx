import { Link } from 'react-router-dom'
import { Moon, Sun, Volume2, VolumeX } from 'lucide-react'
import { useSettings } from '../hooks/useSettings.js'
import { hoverAudio } from '../utils/SoundPlay.js'

// Icons show the CURRENT state; the tooltip / aria-label describes the action.
const Navbar = () => {
  const { theme, muted, toggleTheme, toggleMute } = useSettings()
  const isDark = theme === 'dark'

  return (
    <header className="navbar">
      <Link to="/" className="nav-logo" aria-label="Home" onMouseEnter={hoverAudio}>EN</Link>
      <nav className="nav-right">
        <Link to="/writeups" className="nav-text-link" onMouseEnter={hoverAudio}>writeups</Link>
        <button
          type="button"
          className="nav-btn"
          onClick={toggleMute}
          onMouseEnter={hoverAudio}
          aria-label={muted ? 'Unmute sound' : 'Mute sound'}
          title={muted ? 'Unmute sound' : 'Mute sound'}
          aria-pressed={muted}
        >
          {muted ? <VolumeX className="nav-icon" size={18} /> : <Volume2 className="nav-icon" size={18} />}
        </button>
        <button
          type="button"
          className="nav-btn"
          onClick={toggleTheme}
          onMouseEnter={hoverAudio}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <Moon className="nav-icon" size={18} /> : <Sun className="nav-icon" size={18} />}
        </button>
      </nav>
    </header>
  )
}

export default Navbar
