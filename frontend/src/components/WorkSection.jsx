import {clickAudio, hoverAudio} from '../utils/SoundPlay.js';

const WorkSection = () => {
    const works = [
        {
            "year": 2026,
            "title": "Portfolio (Current one)",
            "status": "tanmayy-beta.vercel.app",
            "href":"tanmayy-beta.vercel.app"
        },
        {
            "year": 2026,
            "title": "DateFlyx (Website for a cafe)",
            "status": "dateflyx.vercel.app",
            "href":"dateflyx.vercel.app"
        },
        {
            "year": 2024,
            "title": "Network vulnerability scanner",
            "status": "NetVulnSc",
            "href":"github.com/Tanmayananda-Sahoo/NetVulnSc"
        }
    ]
    return (
        <div className='work-section'>
            <div className="work-section-top">
                <div className="work-section-header">
                    <p>Works</p>
                </div>
                <div className="work-section-sub-header">
                    <p className="work-section-subheader">some projects to showcase.</p>
                </div>
            </div>
            <div className="work-section-table">
                {
                    works.map((elem) => {
                        return (
                            <div className="work-section-column" key={elem.href}>
                                <div className="year">
                                    <p>{elem.year}</p>
                                </div>
                                <div className="project-name">
                                    {elem.title}
                                </div>
                                <div className="status" onMouseEnter={hoverAudio} onClick={clickAudio}>
                                    <a href={`https://${elem.href}`} target="_blank" rel="noopener noreferrer" className="status-links">{elem.status}</a>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default WorkSection