import { content } from '@/content'
import { pageMetadata } from '@/seo'
import Link from 'next/link'

export const metadata = pageMetadata(
  `Software | ${content.personal.name}`,
  'Production mobile work on payments and maps, shipped Android apps, and two undergraduate systems.',
  '/software',
)

const productionIds: { id: string; meta: string }[] = [
  { id: 'remittance-security', meta: 'Swift Technology · Jul 2026–Present' },
  { id: 'kotlin-migration', meta: 'Kathmandu Living Labs · Apr 2025–Apr 2026' },
]

const academicIds: { id: string; meta: string; writeup?: string }[] = [
  { id: 'autonomous-uav', meta: 'Final-year project · 2025', writeup: '/software/uav' },
  { id: 'public-transport-assistant', meta: 'Minor project · 2024', writeup: '/software/transit' },
]

const apps = [
  {
    year: '2025',
    title: 'Driving License Exam Nepal',
    stack: 'Kotlin, Jetpack Compose, Material 3',
    copy: "Offline-first exam practice for Nepal's driving license test. Published on Google Play with 1,000+ downloads.",
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.hari.drivinglicenseexamnepal_' },
      { label: 'Repository', href: 'https://github.com/harijoshi07/Driving-License-Exam-App' },
    ],
  },
  {
    year: '2026',
    title: 'IPO Share',
    stack: 'Kotlin, Android SDK, MVVM, SQLite, Retrofit',
    copy: 'IPO allotment results and portfolio tracking, with SQLite caching and live results via Retrofit.',
    links: [
      { label: 'Portfolio', href: 'https://harijoshi07.github.io/portfolio/' },
    ],
  },
]

export default function SoftwarePage() {
  const { projects } = content
  const academic = academicIds.flatMap(({ id, meta, writeup }) => {
    const project = projects.find((item) => item.id === id)
    return project ? [{ project, meta, writeup }] : []
  })
  const production = productionIds.flatMap(({ id, meta }) => {
    const project = projects.find((item) => item.id === id)
    return project ? [{ project, meta }] : []
  })

  return (
    <>
      <header className="page-hero">
        <div className="site-shell">
          <p className="eyebrow">Software</p>
          <h1 className="page-title">Systems and software</h1>
          <p className="page-deck">
            Production work first, then the apps I have published, then two undergraduate systems.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="site-shell section-grid">
          <h2 className="section-label">Production</h2>
          <div>
            <div className="record-list">
              {production.map(({ project, meta }) => (
                <article key={project.id} className="record">
                  <div className="record-meta">{meta}</div>
                  <div>
                    <h3 className="record-title">{project.title}</h3>
                    <p className="record-copy">{project.description}</p>
                    <p className="record-copy">{project.systemsFocus}</p>
                    {project.links.length > 0 && (
                      <div className="link-row">
                        {project.links.map((link) => (
                          <a key={link.href} className="text-link" href={link.href} target="_blank" rel="noopener noreferrer">
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-shell section-grid">
          <h2 className="section-label">Apps</h2>
          <div>
            <div className="record-list">
              {apps.map((app) => (
                <article key={app.title} className="record">
                  <div className="record-meta">{app.year}</div>
                  <div>
                    <h3 className="record-title">{app.title}</h3>
                    <p className="record-copy">{app.stack}</p>
                    <p className="record-copy">{app.copy}</p>
                    <div className="link-row">
                      {app.links.map((link) => (
                        <a key={link.href} className="text-link" href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="site-shell section-grid">
          <h2 className="section-label">Undergraduate systems</h2>
          <div>
            <div className="record-list">
              {academic.map(({ project, meta, writeup }) => (
                <article key={project.id} className="record">
                  <div className="record-meta">{meta}</div>
                  <div>
                    <h3 className="record-title">{project.title}</h3>
                    <p className="record-copy">{project.summary}</p>
                    <div className="link-row">
                      {writeup && (
                        <Link className="text-link" href={writeup}>Write-up</Link>
                      )}
                      {project.links.map((link) => (
                        <a key={link.href} className="text-link" href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="link-row section-action">
              <Link className="text-link" href="/research">Research record</Link>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}
