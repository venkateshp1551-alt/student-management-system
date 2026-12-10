import { Link, Navigate } from 'react-router-dom'

const dashboardByRole = {
  admin: '/admin/dashboard',
  faculty: '/faculty/dashboard',
  student: '/student/dashboard',
}

function RouteState({ title, children }) {
  return (
    <main
      style={{
        display: 'grid',
        minHeight: '100vh',
        placeItems: 'center',
        padding: 24,
      }}
    >
      <section className="card card-padding" style={{ width: 'min(100%, 520px)' }}>
        <p className="text-secondary" style={{ marginBottom: 8, fontWeight: 700 }}>EDUSYNC ACCESS</p>
        <h1 style={{ margin: '0 0 12px', fontSize: '1.7rem' }}>{title}</h1>
        <p style={{ marginBottom: 22 }}>{children}</p>
        <Link className="btn btn-outline" to="/">Return to home</Link>
      </section>
    </main>
  )
}

function ProtectedRoute({
  children,
  requiredRole,
  authConfigured = false,
  isLoading = false,
  user = null,
  profile = null,
}) {
  if (!authConfigured) {
    return (
      <RouteState title="Authentication integration pending">
        This dashboard is not available yet. Supabase authentication, session handling, and database-backed role checks must be configured before this route can be protected.
      </RouteState>
    )
  }

  if (isLoading) {
    return (
      <main
        className="loading-screen"
        role="status"
        aria-live="polite"
        style={{ minHeight: '100vh' }}
      >
        <span className="spinner spinner-lg" aria-hidden="true" />
        <span className="text-secondary">Checking your session…</span>
      </main>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  const actualRole = String(profile?.role || '').trim().toLowerCase()

  if (!actualRole) {
    return (
      <RouteState title="Account role unavailable">
        Your account’s role could not be verified from its institution profile. Access is denied until the profile role is available.
      </RouteState>
    )
  }

  if (actualRole !== requiredRole) {
    return <Navigate to={dashboardByRole[actualRole] || '/login'} replace />
  }

  return children
}

export default ProtectedRoute
