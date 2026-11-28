import './Marquee.css'

const WORDS = ['Power Apps', 'Power Automate', 'AI Builder', 'Dataverse', 'Copilot', 'React', 'TypeScript', 'Node.js', 'Power BI', 'Data Science']

/** Tilted, infinitely scrolling band. Decorative, so hidden from assistive tech. */
export function Marquee() {
  const row = (
    <div className="marquee__row">
      {WORDS.map((w) => (
        <span key={w} className="marquee__item">
          {w}
          <svg viewBox="0 0 24 24" width="22" height="22" className="marquee__star">
            <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
          </svg>
        </span>
      ))}
    </div>
  )
  return (
    <div className="marquee-wrap" aria-hidden="true" data-anim>
      <div className="marquee">
        <div className="marquee__track">
          {row}
          {row}
        </div>
      </div>
    </div>
  )
}
