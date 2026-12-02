import '../styles/app-shell.css'

function AppShell() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="app-shell">
        <header className="site-header">
          <a className="brand" href="#main-content" aria-label="CampusCompass home">
            <span className="brand-mark" aria-hidden="true">
              C
            </span>
            <span>CampusCompass</span>
          </a>
          <nav aria-label="Primary navigation">
            <a className="nav-link" href="#main-content" aria-current="page">
              Overview
            </a>
          </nav>
        </header>

        <main id="main-content" tabIndex="-1">
          <section className="welcome" aria-labelledby="welcome-title">
            <p className="eyebrow">Your campus, at a glance</p>
            <h1 id="welcome-title">A clearer way to find your way.</h1>
            <p className="welcome-copy">
              CampusCompass is your starting point for campus life. Your
              workspace is ready for the information that matters to you.
            </p>
            <p className="status-message" role="status" aria-live="polite" aria-atomic="true">
              CampusCompass is ready. No campus information has been added yet.
            </p>
          </section>
        </main>

        <footer className="site-footer">
          <p>CampusCompass</p>
        </footer>
      </div>
    </>
  )
}

export default AppShell
