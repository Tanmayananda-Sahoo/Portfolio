const SectionHead = ({ stamp, title, sub }) => (
  <div className="section-head">
    {stamp}
    <div>
      <h2 className="section-title">{title}</h2>
      <p className="section-sub">{sub}</p>
    </div>
  </div>
)

export default SectionHead
