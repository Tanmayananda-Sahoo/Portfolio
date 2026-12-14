// A little postage stamp: perforated paper edge, coloured panel, thin inner frame, icon.
const W = 64
const H = 78
const R = 2.6 // perforation radius
const STEP = 8.5 // approx distance between perforations

function buildPath() {
  const nx = Math.round(W / STEP)
  const ny = Math.round(H / STEP)
  const sx = W / nx
  const sy = H / ny
  let d = 'M0 0'
  for (let i = 0; i < nx; i++) { // top, left -> right
    const m = i * sx + sx / 2
    d += ` L${m - R} 0 A${R} ${R} 0 0 0 ${m + R} 0 L${(i + 1) * sx} 0`
  }
  for (let i = 0; i < ny; i++) { // right, top -> bottom
    const m = i * sy + sy / 2
    d += ` L${W} ${m - R} A${R} ${R} 0 0 0 ${W} ${m + R} L${W} ${(i + 1) * sy}`
  }
  for (let i = nx - 1; i >= 0; i--) { // bottom, right -> left
    const m = i * sx + sx / 2
    d += ` L${m + R} ${H} A${R} ${R} 0 0 0 ${m - R} ${H} L${i * sx} ${H}`
  }
  for (let i = ny - 1; i >= 0; i--) { // left, bottom -> top
    const m = i * sy + sy / 2
    d += ` L0 ${m + R} A${R} ${R} 0 0 0 0 ${m - R} L0 ${i * sy}`
  }
  return d + ' Z'
}

const PATH = buildPath()

const Stamp = ({ icon: Icon, tone = 'indigo', number, tilt = -4 }) => (
  <div className={`stamp stamp-${tone}`} style={{ '--tilt': `${tilt}deg` }} aria-hidden="true">
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="stamp-bg">
      <path d={PATH} className="stamp-paper" />
      <rect x="6" y="6" width={W - 12} height={H - 12} rx="1.5" className="stamp-panel" />
      <rect x="9" y="9" width={W - 18} height={H - 18} rx="1" className="stamp-frame" />
    </svg>
    <Icon className="stamp-icon" size={26} strokeWidth={1.5} />
    {number && <span className="stamp-no">{number}</span>}
  </div>
)

export default Stamp
