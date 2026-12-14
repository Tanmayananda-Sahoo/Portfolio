import { ShieldCheck } from 'lucide-react'
import { useSettings } from '../hooks/useSettings.js'
import Stamp from './Stamp.jsx'
import SectionHead from './SectionHead.jsx'
import Card from './Card.jsx'

// Edit the text for each project in src/i18n/translations.js (works.* and tag.* keys).
const works = [
  { year: 2026, href: 'tanmayy-beta.vercel.app', titleKey: 'works.portfolio', tagKey: 'tag.site',
    bullets: ['works.portfolio.b1', 'works.portfolio.b2'] },
  { year: 2026, href: 'dateflyx.vercel.app', titleKey: 'works.dateflyx', tagKey: 'tag.web',
    bullets: ['works.dateflyx.b1', 'works.dateflyx.b2'] },
  { year: 2024, href: 'github.com/Tanmayananda-Sahoo/NetVulnSc', titleKey: 'works.scanner', tagKey: 'tag.security',
    bullets: ['works.scanner.b1', 'works.scanner.b2'] },
]

const WorkSection = () => {
  const { t } = useSettings()
  return (
    <section className="work-section">
      <SectionHead
        stamp={<Stamp icon={ShieldCheck} tone="indigo" number="01" tilt={-4} />}
        title={t('works.title')}
        sub={t('works.sub')}
      />
      <div className="card-list">
        {works.map((w) => (
          <Card
            key={w.href}
            href={`https://${w.href}`}
            title={t(w.titleKey)}
            tag={t(w.tagKey)}
            bullets={w.bullets.map((k) => t(k))}
            foot={<><span>{w.year}</span><span>·</span><span>{w.href}</span></>}
          />
        ))}
      </div>
    </section>
  )
}

export default WorkSection
