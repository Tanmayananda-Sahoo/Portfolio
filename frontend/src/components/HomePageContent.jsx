import React from 'react'
import FooterSection from '../components/FooterSection.jsx'
import "slot-text/style.css";
import { SlotText } from "slot-text/react";
import WorkSection from '../components/WorkSection.jsx'
import WriteupsSection from '../components/WriteupsSection.jsx'
import OffScreen from './OffScreen.jsx';
import ContactChat from './ContactChat.jsx';
import CertificationsSection from './CertificationsSection.jsx';
import { hoverAudio } from '../utils/SoundPlay.js';
import { Link } from 'react-router-dom';
import DraggableAvatar from '../components/DraggableAvatar.jsx';
import { FileText } from 'lucide-react';
import { useSettings } from '../hooks/useSettings.js';

const HomePageContent = () => {
  const { theme, t } = useSettings();
  const [japanese, setJapanese] = React.useState(true);

  React.useEffect(() => {
    const id = setInterval(() => setJapanese((j) => !j), 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <div className='page-content'>
        <DraggableAvatar />
        <h4 className='home-page-header relative z-10'>
          <SlotText
            text={japanese ? t('hero.altName') : "Tanmayy"}
            options={{ direction: japanese ? "up" : "down", color: theme === "dark" ? "white" : "#3B5BDB" }}
          />
        </h4>
        <div className="home-page-sub-header">
          <p className="home-page-subheader">{t('hero.updated')}</p>
          <div className="nav-subheader-btn">
            <span className="live-dot"></span>
            <span>{t('hero.learning')}</span>
          </div>
        </div>
        <div className="home-page-desc">
          <p>{t('about.p1')} <span><Link to="https://github.com/Tanmayananda-Sahoo" style={{ "textDecoration": "none" }} target="_blank" >Github</Link></span></p>
          <p>{t('about.p2')}</p>
          <p>{t('about.p2b')}</p>
          <p>{t('about.p3')}</p>
          <p>{t('about.p4')} <span><Link to="https://linkedin.com/in/tanmayananda-sahoo" target="_blank" style={{ 'textDecoration': 'none' }}>LinkedIn</Link></span>{t('about.p4End')}</p>
        </div>

        <div className="home-page-tags-container">
          <div
            className="home-page-tags"
            onMouseEnter={hoverAudio}
          ><span className="strong">22</span> {t('stats.repos')}</div>
          <span
            className="home-page-tags"
            onMouseEnter={hoverAudio}><span className="strong">~1k</span> {t('stats.commits')}</span>
          <span
            className="home-page-tags"
            onMouseEnter={hoverAudio}><span className="strong">5</span> {t('stats.languages')}</span>
          <span
            className="home-page-tags"
            onMouseEnter={hoverAudio}>
            <span className="live-dot"></span>
            <span className="strong">{t('stats.live')}</span>
          </span>
        </div>
        <div className="home-page-resume-btn-container">
          <a
            href="/Tanmayananda_Sahoo_Resume.pdf"
            download="Tanmayy_Resume.pdf"
            onMouseEnter={hoverAudio}
            className="resume-btn">
            <FileText size={16} />
            {t('resume')}
          </a>
        </div>
        <WorkSection />
        <WriteupsSection />
        <CertificationsSection />
        <OffScreen />
        <ContactChat />
        <FooterSection />
      </div>
    </>
  )
}

export default HomePageContent