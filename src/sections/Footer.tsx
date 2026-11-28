import { ArrowUp } from 'lucide-react'
import { site } from '../data/site'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { SECTIONS } from '../components/Nav'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__big display" aria-hidden="true">
            Let's build something <span className="grad-text">useful.</span>
          </p>
          <p className="footer__note mono">
            <span className="footer__ok" aria-hidden="true" /> Flow completed · {site.location}
          </p>
        </div>
        <nav aria-label="Footer" className="footer__nav">
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {site.name}. Built with React, TypeScript &amp; Motion.
          </p>
          <div className="footer__social">
            <a href={site.links.github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)">
              <GitHubIcon size={18} />
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)">
              <LinkedInIcon size={17} />
            </a>
            <a href="#home" className="footer__top" aria-label="Back to top">
              <ArrowUp size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
