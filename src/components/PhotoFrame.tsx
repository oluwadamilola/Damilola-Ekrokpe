import { site } from '../data/site'
import './PhotoFrame.css'

/**
 * Portrait slot. Set `site.photo` (e.g. '/damilola.jpg' in /public) to show a real photo;
 * until then an intentional monogram is shown. Never replaced with a generated face.
 */
export function PhotoFrame() {
  const ring = 'POWER PLATFORM • AI & AUTOMATION • SOFTWARE • DATA • '
  return (
    <figure className="photo" data-anim>
      <svg className="photo__ring" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id="ring-path" d="M100,100 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0" />
        </defs>
        <text>
          <textPath href="#ring-path" textLength="540">
            {ring}
          </textPath>
        </text>
      </svg>
      <div className="photo__frame">
        {site.photo ? (
          <img src={site.photo} alt={`Portrait of ${site.name}`} width={480} height={480} loading="lazy" decoding="async" />
        ) : (
          <div className="photo__mono" aria-hidden="true">
            <span>D</span>
            <span>O</span>
          </div>
        )}
      </div>
      <span className="photo__badge mono" aria-hidden="true">
        London, UK
      </span>
      {!site.photo && <figcaption className="visually-hidden">{site.name}</figcaption>}
    </figure>
  )
}
