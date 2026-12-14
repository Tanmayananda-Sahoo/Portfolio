import { Award } from 'lucide-react'
import { useSettings } from '../hooks/useSettings.js'
import Stamp from './Stamp.jsx'
import SectionHead from './SectionHead.jsx'
import Typewriter from './Typewriter.jsx'

// When you have real certificates, replace the <div className="card card-soon"> below
// with <Card ... /> items, the same way WorkSection.jsx does it.
const CertificationsSection = () => {
  const { t } = useSettings()
  return (
    <section className="work-section">
      <SectionHead
        stamp={<Stamp icon={Award} tone="forest" number="03" tilt={-2} />}
        title={t('certs.title')}
        sub={t('certs.sub')}
      />
      <div className="card card-soon" role="status">
        <Typewriter phrases={[t('certs.soon1'), t('certs.soon2')]} />
      </div>
    </section>
  )
}

export default CertificationsSection
