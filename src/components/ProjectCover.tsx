import type { Project } from '../data/projects'
import './ProjectCover.css'

/**
 * Decorative, generated cover art per category, so no fake screenshots.
 * If `project.image` is provided, the real screenshot is shown instead.
 */
export function ProjectCover({ project, size = 'card' }: { project: Project; size?: 'card' | 'hero' }) {
  if (project.image) {
    return (
      <div className={`cover cover--${size}`} data-accent={project.accent}>
        <img src={project.image} alt={project.imageAlt ?? `Screenshot of ${project.title}`} loading="lazy" decoding="async" />
      </div>
    )
  }
  return (
    <div className={`cover cover--${size}`} data-accent={project.accent} aria-hidden="true">
      <span className="cover__glow" />
      <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className="cover__art">
        {project.category === 'Power Platform' && <NodesArt />}
        {project.category === 'Full-stack' && <StackArt />}
        {project.category === 'Data & AI' && <DataArt seed={project.slug.length} />}
        {project.category === 'Frontend' && <GridArt />}
      </svg>
      <span className="cover__tag mono">{project.category}</span>
    </div>
  )
}

function NodesArt() {
  return (
    <g className="art-nodes">
      <path d="M60 50 C 120 50, 110 120, 170 120 S 240 60, 270 60" />
      <path d="M60 50 C 100 50, 120 30, 170 30" />
      <path d="M170 120 L 250 140" />
      {[
        [60, 50],
        [170, 30],
        [170, 120],
        [270, 60],
        [250, 140],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} className="art-node" style={{ animationDelay: `${i * 0.35}s` }}>
          <rect x="-20" y="-13" width="40" height="26" rx="7" />
          <circle r="4" />
        </g>
      ))}
    </g>
  )
}

function StackArt() {
  return (
    <g className="art-stack">
      <rect x="44" y="26" width="232" height="128" rx="10" className="art-win" />
      <rect x="44" y="26" width="232" height="18" rx="10" className="art-bar" />
      <rect x="56" y="56" width="46" height="86" rx="6" className="art-side" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={112 + i * 54} y="56" width="46" height="30" rx="6" className="art-stat" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={116 + i * 25} y={132 - [26, 38, 20, 44, 32, 40][i]} width="14" height={[26, 38, 20, 44, 32, 40][i]} rx="3" className="art-col" style={{ animationDelay: `${i * 0.1}s` }} />
      ))}
    </g>
  )
}

function DataArt({ seed }: { seed: number }) {
  const pts = Array.from({ length: 34 }, (_, i) => {
    const a = (i * 137.5 + seed * 11) * (Math.PI / 180)
    const r = 18 + ((i * 29 + seed * 7) % 60)
    const cx = i % 3 === 0 ? 100 : i % 3 === 1 ? 210 : 160
    const cy = i % 3 === 0 ? 80 : i % 3 === 1 ? 95 : 60
    return [cx + Math.cos(a) * r * 0.9, cy + Math.sin(a) * r * 0.55, i % 3] as const
  })
  return (
    <g className="art-data">
      <path d="M20 150 C 80 140, 120 100, 170 110 S 260 60, 300 40" className="art-trend" />
      {pts.map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r={2 + (i % 4)} className={`art-pt art-pt--${c}`} style={{ animationDelay: `${(i % 7) * 0.15}s` }} />
      ))}
    </g>
  )
}

function GridArt() {
  return (
    <g className="art-grid">
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={52 + (i % 4) * 56} y={36 + Math.floor(i / 4) * 58} width="46" height="48" rx="8" style={{ animationDelay: `${i * 0.12}s` }} />
      ))}
    </g>
  )
}
