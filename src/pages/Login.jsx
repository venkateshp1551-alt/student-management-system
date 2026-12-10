import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Users,
} from 'lucide-react'
import './Login.css'

function Login({ isLoading = false }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setNotice('')

    const nextErrors = {}
    if (!email.trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!password) {
      nextErrors.password = 'Enter your password.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setNotice('Authentication is not connected yet. Sign-in will be available after the auth service is configured.')
    }
  }

  function handleEmailChange(event) {
    setEmail(event.target.value)
    setErrors((current) => ({ ...current, email: '' }))
    setNotice('')
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value)
    setErrors((current) => ({ ...current, password: '' }))
    setNotice('')
  }

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-panel-inner">
          <a className="login-brand" href="/" aria-label="EduSync home">
            <span className="login-brand-mark"><GraduationCap size={24} /></span>
            <span>Edu<span>Sync</span></span>
          </a>

          <div className="login-welcome">
            <span className="login-eyebrow">YOUR CAMPUS, IN SYNC</span>
            <h1>Welcome Back</h1>
            <p>Sign in to continue to your EduSync workspace.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <label className="login-field">
              <span className="login-label">Email address</span>
              <span className={`login-input-wrap${errors.email ? ' has-error' : ''}`}>
                <Mail size={18} aria-hidden="true" />
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@institution.edu"
                  value={email}
                  onChange={handleEmailChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'login-email-error' : undefined}
                />
              </span>
              {errors.email && <span className="login-error" id="login-email-error">{errors.email}</span>}
            </label>

            <label className="login-field">
              <span className="login-label">Password</span>
              <span className={`login-input-wrap${errors.password ? ' has-error' : ''}`}>
                <LockKeyhole size={18} aria-hidden="true" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={handlePasswordChange}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'login-password-error' : undefined}
                />
                <button
                  className="login-password-toggle"
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
              {errors.password && <span className="login-error" id="login-password-error">{errors.password}</span>}
            </label>

            <div className="login-options">
              <label className="login-remember">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <button
                className="login-forgot"
                type="button"
                onClick={() => setNotice('Password reset will be available after the authentication service is configured.')}
              >
                Forgot password?
              </button>
            </div>

            {notice && <p className="login-notice" role="status">{notice}</p>}

            <button className="login-submit" type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="login-spinner" aria-hidden="true" />
                  Signing in...
                </>
              ) : (
                <>Sign in <ArrowRight size={18} aria-hidden="true" /></>
              )}
            </button>
          </form>

          <div className="login-secure-note">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>Secure access for your campus community</span>
          </div>

          <a className="login-back-home" href="/">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Home
          </a>
        </div>
        <div className="login-copyright">© {new Date().getFullYear()} EduSync</div>
      </section>

      <aside className="login-aside" aria-label="About EduSync">
        <div className="login-aside-pattern" />
        <a className="login-aside-home" href="/">Back to website <ArrowRight size={15} /></a>
        <div className="login-aside-content">
          <span className="login-aside-kicker"><span /> ONE CONNECTED CAMPUS</span>
          <h2>Every part of campus life, working together.</h2>
          <p>EduSync brings student information, attendance, courses, and academic progress into one shared space.</p>

          <div className="login-illustration" aria-hidden="true">
            <div className="login-illustration-glow" />
            <div className="login-illustration-orbit orbit-a" />
            <div className="login-illustration-orbit orbit-b" />
            <div className="login-illustration-card">
              <div className="illustration-card-header">
                <span className="illustration-logo"><GraduationCap size={17} /></span>
                <span>Campus overview</span>
                <i />
              </div>
              <div className="illustration-card-title">Your campus at a glance</div>
              <div className="illustration-metrics">
                <div><span className="metric-icon metric-blue"><Users size={15} /></span><i /><b /></div>
                <div><span className="metric-icon metric-green"><BookOpen size={15} /></span><i /><b /></div>
                <div><span className="metric-icon metric-violet"><ShieldCheck size={15} /></span><i /><b /></div>
              </div>
              <div className="illustration-chart">
                <span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
              </div>
              <div className="illustration-card-footer"><i /><span>Connected and ready to go</span></div>
            </div>
            <div className="login-illustration-float float-users"><Users size={16} /><span>One community</span></div>
            <div className="login-illustration-float float-shield"><ShieldCheck size={17} /></div>
          </div>

          <div className="login-aside-points">
            <span><i /> Student profiles</span>
            <span><i /> Attendance</span>
            <span><i /> Academic records</span>
          </div>
        </div>
        <div className="login-aside-footer">One Campus. One Platform. Complete Academic Management.</div>
      </aside>
    </main>
  )
}

export default Login
