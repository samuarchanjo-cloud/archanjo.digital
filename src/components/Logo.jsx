export default function Logo({ light = false }) {
  return (
    <a className="logo" href="#inicio" aria-label="Archanjo Digital — início">
      <span className={`logo-mark ${light ? 'logo-mark--light' : ''}`}>A</span>
      <span className="logo-type"><b>ARCHANJO</b><small>DIGITAL</small></span>
    </a>
  )
}
