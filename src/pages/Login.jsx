import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import './Login.css'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername]     = useState('')
  const [password, setPassword]     = useState('')
  const [showPw, setShowPw]         = useState(false)
  const [remember, setRemember]     = useState(false)
  const [loading, setLoading]       = useState(false)
  const [error, setError]           = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!username.trim()) { setError('Please enter your username.'); return }
    if (!password)        { setError('Please enter your password.');  return }

    setLoading(true)
    // Simulate network latency
    await new Promise(r => setTimeout(r, 900))

    const result = login(username.trim(), password)
    setLoading(false)

    if (result.success) {
      navigate('/', { replace: true })
    } else {
      setError(result.error || 'Invalid credentials. Please try again.')
    }
  }

  return (
    <div className="login-root">

      {/* ── LEFT PANEL ── */}
      <div className="login-left">
        {/* Geometric background */}
        <div className="login-geo">
          <div className="login-geo-grid" />
          <div className="login-geo-bar" />
          <div className="login-geo-bar2" />
          <div className="login-geo-circle" />
          <div className="login-geo-circle2" />
          <div className="login-geo-arc" />
        </div>

        {/* Top content */}
        <div className="login-left-top">
          {/* Brand */}
          <div className="login-brand">
            <div className="login-brand-mark">KCG</div>
            <div>
              <div className="login-brand-name">Kabeer Consulting Group</div>
              <div className="login-brand-sub">Enterprise Resource Platform</div>
            </div>
          </div>

          {/* Hero copy */}
          <div className="login-hero">
            <div className="login-hero-eyebrow">
              <div className="login-hero-eyebrow-line" />
              <span className="login-hero-eyebrow-text">Secure Access</span>
            </div>

            <h1 className="login-hero-heading">
              Run your<br />
              business<br />
              <em>intelligently.</em>
            </h1>

            <p className="login-hero-desc">
              A unified platform for sales, inventory, accounting,
              and customer management — purpose-built for your team.
            </p>

            <div className="login-features">
              {[
                'End-to-end transaction management',
                'Real-time inventory & warehouse control',
                'Financial reporting & GL accounting',
              ].map(f => (
                <div className="login-feature" key={f}>
                  <div className="login-feature-dot" />
                  <span className="login-feature-text">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="login-left-bottom">
          <div className="login-version-badge">
            <div className="login-version-dot" />
            v2.0 — Production
          </div>
          <div className="login-copyright">
            © {new Date().getFullYear()} Kabeer Consulting Group
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="login-right">
        <div className="login-form-wrap">

          {/* Header */}
          <div className="login-form-header">
            <div className="login-form-greeting">Welcome back</div>
            <h2 className="login-form-title">
              Sign <em>in</em> to<br />your account
            </h2>
            <p className="login-form-subtitle">
              Enter your credentials to access the KCG platform.
            </p>
          </div>

          {/* Form */}
          <form className="login-form" onSubmit={handleSubmit} noValidate>

            {/* Username */}
            <div className="login-field">
              <label className="login-label" htmlFor="login-username">
                Username
              </label>
              <div className="login-input-wrap">
                <input
                  id="login-username"
                  type="text"
                  className={`login-input${error && !username.trim() ? ' has-error' : ''}`}
                  placeholder="Enter your username"
                  value={username}
                  onChange={e => { setUsername(e.target.value); setError('') }}
                  autoComplete="username"
                  autoFocus
                />
                <span className="login-input-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </span>
              </div>
            </div>

            {/* Password */}
            <div className="login-field">
              <label className="login-label" htmlFor="login-password">
                Password
              </label>
              <div className="login-input-wrap">
                <input
                  id="login-password"
                  type={showPw ? 'text' : 'password'}
                  className={`login-input${error && !password ? ' has-error' : ''}`}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError('') }}
                  autoComplete="current-password"
                />
                <span className="login-input-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <button
                  type="button"
                  className="login-pw-toggle"
                  onClick={() => setShowPw(v => !v)}
                  tabIndex={-1}
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Options row */}
            <div className="login-row-opts">
              <label className="login-remember">
                <input
                  type="checkbox"
                  className="login-remember-checkbox"
                  checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                />
                <span className="login-remember-label">Remember me</span>
              </label>
              <button type="button" className="login-forgot">
                Forgot password?
              </button>
            </div>

            {/* Error */}
            {error && (
              <div className="login-error">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              <div className="login-submit-accent" />
              {loading ? (
                <>
                  <div className="login-submit-spinner" />
                  Signing in…
                </>
              ) : (
                <>
                  Sign In
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="login-form-footer">
            <div className="login-footer-text">
              Having trouble? Contact your system administrator.
            </div>
            <div className="login-footer-secure">
              <div className="login-footer-secure-dot" />
              Secured with 256-bit encryption
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
