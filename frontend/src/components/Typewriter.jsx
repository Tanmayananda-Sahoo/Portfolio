import React from 'react'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// split into user-visible characters so Hindi/Odia letters never get cut in half
function graphemes(str) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(str), (s) => s.segment)
  }
  return Array.from(str)
}

// Types a phrase, holds, erases it, then moves on to the next one (loops forever).
const Typewriter = ({ phrases }) => {
  const key = phrases.join('\u0000')
  const [reduce] = React.useState(prefersReducedMotion)
  const [text, setText] = React.useState('')

  React.useEffect(() => {
    if (reduce) return
    const list = key.split('\u0000').map(graphemes)
    let phrase = 0
    let count = 0
    let deleting = false
    let timer

    const tick = () => {
      const chars = list[phrase]
      let delay
      if (!deleting) {
        count = Math.min(count + 1, chars.length)
        setText(chars.slice(0, count).join(''))
        if (count === chars.length) {
          deleting = true
          delay = 1900 // hold the finished phrase
        } else {
          delay = 70 + Math.random() * 70 // uneven rhythm feels like real typing
        }
      } else {
        count -= 1
        setText(chars.slice(0, count).join(''))
        if (count === 0) {
          deleting = false
          phrase = (phrase + 1) % list.length
          delay = 500
        } else {
          delay = 28
        }
      }
      timer = setTimeout(tick, delay)
    }

    timer = setTimeout(tick, 600)
    return () => clearTimeout(timer)
  }, [key, reduce])

  const shown = reduce ? phrases[0] : text

  return (
    <span className="tw">
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true">
        {shown}
        <span className="tw-cursor">_</span>
      </span>
    </span>
  )
}

export default Typewriter
