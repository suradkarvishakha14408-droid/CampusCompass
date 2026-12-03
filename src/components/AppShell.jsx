import { useEffect, useLayoutEffect, useState } from 'react'
import '../styles/app-shell.css'

const TEXT_SIZE_PREFERENCE_KEY = 'campuscompass.textSize'
const HIGH_CONTRAST_PREFERENCE_KEY = 'campuscompass.highContrast'

const isTextSizePreference = (value) =>
  value === 'small' || value === 'normal' || value === 'large'

function getStoredTextSize() {
  if (typeof window === 'undefined') {
    return 'normal'
  }

  try {
    const storedTextSize = window.localStorage.getItem(TEXT_SIZE_PREFERENCE_KEY)
    return isTextSizePreference(storedTextSize) ? storedTextSize : 'normal'
  } catch (error) {
    console.error('Unable to read the text-size preference from localStorage.', error)
    return 'normal'
  }
}

function getStoredHighContrast() {
  if (typeof window === 'undefined') {
    return false
  }

  try {
    return window.localStorage.getItem(HIGH_CONTRAST_PREFERENCE_KEY) === 'true'
  } catch (error) {
    console.error('Unable to read the high-contrast preference from localStorage.', error)
    return false
  }
}

function AppShell() {
  const [textSize, setTextSize] = useState(getStoredTextSize)
  const [highContrast, setHighContrast] = useState(getStoredHighContrast)

  useLayoutEffect(() => {
    document.documentElement.dataset.textSize = textSize
    document.documentElement.dataset.highContrast = String(highContrast)
  }, [textSize, highContrast])

  useEffect(() => {
    try {
      window.localStorage.setItem(TEXT_SIZE_PREFERENCE_KEY, textSize)
    } catch (error) {
      console.error('Unable to save the text-size preference to localStorage.', error)
    }
  }, [textSize])

  useEffect(() => {
    try {
      window.localStorage.setItem(
        HIGH_CONTRAST_PREFERENCE_KEY,
        String(highContrast),
      )
    } catch (error) {
      console.error('Unable to save the high-contrast preference to localStorage.', error)
    }
  }, [highContrast])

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
            <a className="nav-link" href="#accessibility-settings">
              Accessibility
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

          <section
            className="welcome accessibility-settings"
            id="accessibility-settings"
            tabIndex="-1"
            aria-labelledby="accessibility-title"
          >
            <p className="eyebrow">Accessibility</p>
            <h2 id="accessibility-title">Accessibility preferences</h2>
            <p className="welcome-copy">
              Choose the text size used throughout CampusCompass.
            </p>
            <fieldset className="text-size-setting">
              <legend>Text size</legend>
              <div className="text-size-options">
                <label className="text-size-option">
                  <input
                    type="radio"
                    name="text-size"
                    value="small"
                    checked={textSize === 'small'}
                    onChange={() => setTextSize('small')}
                  />
                  <span>Small</span>
                </label>
                <label className="text-size-option">
                  <input
                    type="radio"
                    name="text-size"
                    value="normal"
                    checked={textSize === 'normal'}
                    onChange={() => setTextSize('normal')}
                  />
                  <span>Normal</span>
                </label>
                <label className="text-size-option">
                  <input
                    type="radio"
                    name="text-size"
                    value="large"
                    checked={textSize === 'large'}
                    onChange={() => setTextSize('large')}
                  />
                  <span>Large</span>
                </label>
              </div>
            </fieldset>
            <fieldset className="high-contrast-setting">
              <legend>Color contrast</legend>
              <label className="high-contrast-option" htmlFor="high-contrast-mode">
                <input
                  id="high-contrast-mode"
                  type="checkbox"
                  checked={highContrast}
                  aria-describedby="high-contrast-description"
                  onChange={(event) => setHighContrast(event.target.checked)}
                />
                <span>High Contrast Mode</span>
              </label>
              <p className="preference-help" id="high-contrast-description">
                Use a high-contrast color theme throughout CampusCompass.
              </p>
            </fieldset>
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
