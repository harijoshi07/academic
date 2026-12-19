import { content } from '@/content'
import { pageMetadata } from '@/seo'
import Link from 'next/link'

export const metadata = pageMetadata(
  `Research | ${content.personal.name}`,
  content.hero.thesis,
  '/research',
)

const writeups: Record<string, string> = {
  'autonomous-uav-investigation': '/software/uav',
  'public-transport-investigation': '/software/transit',
}

const recordIds = [
  'remittance-security-investigation',
  'kotlin-migration-investigation',
  'autonomous-uav-investigation',
  'public-transport-investigation',
]

const productionIds = ['remittance-security-investigation', 'kotlin-migration-investigation']

export default function ResearchPage() {
  const { hero, currentResearch, investigations, publications } = content
  const records = recordIds.flatMap((id) => {
    const investigation = investigations.find((item) => item.id === id)
    return investigation ? [investigation] : []
  })

  return (
    <>
      <header className="page-hero">
        <div className="site-shell">
          <p className="eyebrow">Research</p>
          <h1 className="page-title">Research record</h1>
          <p className="page-deck">{hero.thesis}</p>
        </div>
      </header>

      <section className="section" id="current-work">
        <div className="site-shell section-grid">
          <h2 className="section-label">Work so far</h2>
          <div>
            <p className="record-copy research-home-status">{currentResearch?.status}</p>
            <div className="record-list" style={{ marginTop: '28px' }}>
              {records.map((inv) => (
                <article key={inv.id} className="record">
                  <div className="record-meta">
                    <div>{inv.context}</div>
                  </div>
                  <div>
                    <h3 className="record-title">{inv.title}</h3>

                    <p className="research-subhead">Question</p>
                    <p className="record-copy" style={{ color: 'var(--ink)', fontWeight: 500 }}>
                      {inv.question}
                    </p>

                    <p className="research-subhead">What was built</p>
                    <p className="record-copy">{inv.methodology}</p>

                    <p className="research-subhead">
                      {productionIds.includes(inv.id) ? 'What I learned' : 'What was found'}
                    </p>
                    <p className="record-copy">{inv.findings}</p>

                    <div className="link-row">
                      {writeups[inv.id] && (
                        <Link className="text-link" href={writeups[inv.id]}>Write-up</Link>
                      )}
                      {inv.links.map((link) => (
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

      {publications.length > 0 && (
        <section className="section">
          <div className="site-shell section-grid">
            <h2 className="section-label">Publications</h2>
            <div>
              <div className="record-list">
                {publications.map((pub) => (
                  <article key={pub.id} className="record">
                    <div className="record-meta">
                      <div>{pub.year}</div>
                      <div>{pub.type}</div>
                      <div>{pub.venue}</div>
                    </div>
                    <div>
                      <span className="status">{pub.status}</span>
                      <h3 className="record-title">{pub.title}</h3>
                      <p className="record-authors">{pub.authors}</p>
                      <p className="record-copy">{pub.abstract}</p>
                      <p className="record-copy record-contribution">
                        <strong>Study contribution:</strong> {pub.contribution}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section" id="directions">
        <div className="site-shell section-grid">
          <h2 className="section-label">Research directions</h2>
          <div className="content-flow">
            <p className="record-copy">
              Coding agents now write and migrate much of the code that ships. Writing code has become cheap, but checking it has not, and a rewrite can pass every test while losing a rule that no test states, such as &ldquo;this session must expire&rdquo; or &ldquo;this transfer limit is enforced on the server&rdquo;. These are the studies I want to do next. All three use open-source apps and public data, not employer code.
            </p>
            <p className="record-copy">
              <strong>Where mobile money apps enforce their checks.</strong> For device binding, idle timeouts, transfer limits and tamper detection, which are enforced by the server, which exist only in the client, and which are missing? First step: turn the checks I have implemented into a codebook, then apply it to open-source Android wallet and payment apps by reading the client code and the API it calls.
            </p>
            <p className="record-copy">
              <strong>Do security checks survive a rewrite?</strong> When Java is converted to Kotlin, by a tool or a coding agent, every reference has to become a nullable or a non-null type, and a guard can change meaning even when the tests still pass. First step: collect commits from open-source Android projects that converted Java files to Kotlin, and use differential tests to check whether input validation and session handling behave the same before and after.
            </p>
            <p className="record-copy">
              <strong>Would the tests notice?</strong> Mutation testing deletes or weakens a line of code and checks whether any test fails. I want to use it to measure whether Android test suites catch the removal of a security check, which says how much a passing build should be trusted on an agent-written change. First step: run a mutation testing tool on the login and session code of an open-source Android app.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
