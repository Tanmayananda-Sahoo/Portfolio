import React from 'react'
import { ArrowDown } from 'lucide-react'
import { useSettings } from '../hooks/useSettings.js'

// A tiny scripted conversation that plays once when it scrolls into view.
// from: 'you' = the visitor (right), 'me' = Tanmay (left, shows typing dots first).
const MESSAGES = [
  { from: 'you', key: 'chat.q' },
  { from: 'me', key: 'chat.a1', link: { href: 'https://linkedin.com/in/tanmayananda-sahoo', label: 'LinkedIn', external: true } },
  { from: 'me', key: 'chat.a2', link: { href: 'mailto:tanmayananda.sahoo@gmail.com', label: 'tanmayananda.sahoo@gmail.com' } },
  { from: 'you', key: 'chat.thanks' },
  { from: 'me', key: 'chat.bye', arrow: true },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function renderText(text, link) {
  if (!link) return text
  const [before, after = ''] = text.split('{link}')
  return (
    <>
      {before}
      <a
        href={link.href}
        className="bubble-link"
        {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {link.label}
      </a>
      {after}
    </>
  )
}

const ContactChat = () => {
  const { t } = useSettings()
  const sectionRef = React.useRef(null)
  const [reduce] = React.useState(prefersReducedMotion)
  const [started, setStarted] = React.useState(reduce)
  const [shown, setShown] = React.useState(reduce ? MESSAGES.length : 0)
  const [typing, setTyping] = React.useState(false)

  // start when the section scrolls into view (once)
  React.useEffect(() => {
    if (started) return
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          obs.disconnect()
        }
      },
      { rootMargin: '0px 0px -15% 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [started])

  // reveal one message at a time; Tanmay's messages get typing dots first
  React.useEffect(() => {
    if (!started || shown >= MESSAGES.length) return
    const timers = []
    const next = MESSAGES[shown]
    timers.push(
      setTimeout(() => {
        if (next.from === 'me') {
          setTyping(true)
          timers.push(
            setTimeout(() => {
              setTyping(false)
              setShown((n) => n + 1)
            }, 800)
          )
        } else {
          setShown((n) => n + 1)
        }
      }, next.from === 'me' ? 450 : 900)
    )
    return () => timers.forEach(clearTimeout)
  }, [started, shown])

  const done = shown >= MESSAGES.length

  return (
    <section className="chat" ref={sectionRef} aria-label={t('chat.label')}>
      <div className="chat-thread">
        {MESSAGES.slice(0, shown).map((m) => (
          <div key={m.key} className={`bubble ${m.from === 'me' ? 'bubble-me' : 'bubble-you'}`}>
            {renderText(t(m.key), m.link)}
            {m.arrow && <ArrowDown className="bubble-arrow" size={15} aria-hidden="true" />}
          </div>
        ))}
        {typing && (
          <div className="bubble bubble-me typing" aria-hidden="true">
            <span /><span /><span />
          </div>
        )}
      </div>
      <p className={`chat-quote ${done ? 'show' : ''}`}>
        &ldquo;{t('chat.quote')}&rdquo;
        <br />
        <span>{t('chat.quoteBy')}</span>
      </p>
    </section>
  )
}

export default ContactChat
