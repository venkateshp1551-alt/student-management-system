import { lazy, Suspense } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

const AdminDashboard = lazy(() => import('./pages/AdminDashboard.jsx'))
const FacultyDashboard = lazy(() => import('./pages/FacultyDashboard.jsx'))
const StudentDashboard = lazy(() => import('./pages/StudentDashboard.jsx'))

function RouteLoading() {
  return (
    <main className="loading-screen" role="status" aria-live="polite" style={{ minHeight: '100vh' }}>
      <span className="spinner spinner-lg" aria-hidden="true" />
      <span className="text-secondary">Loading your workspace…</span>
    </main>
  )
}

function NotFound() {
  return (
    <main
      style={{
        display: 'grid',
        minHeight: '100vh',
        placeItems: 'center',
        padding: 24,
        textAlign: 'center',
      }}
    >
      <section className="card card-padding" style={{ width: 'min(100%, 440px)' }}>
        <p className="text-secondary" style={{ marginBottom: 8, fontWeight: 700 }}>404 · PAGE NOT FOUND</p>
        <h1 style={{ margin: '0 0 12px', fontSize: '2rem' }}>This page isn’t here</h1>
        <p style={{ marginBottom: 24 }}>The page may have moved or the address may be incorrect.</p>
        <Link className="btn btn-primary" to="/">Back to EduSync</Link>
      </section>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/contact" element={<Navigate to="/#contact" replace />} />
          <Route
            path="/admin/dashboard"
            element={(
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            )}
          />
          <Route
            path="/faculty/dashboard"
            element={(
              <ProtectedRoute requiredRole="faculty">
                <FacultyDashboard />
              </ProtectedRoute>
            )}
          />
          <Route
            path="/student/dashboard"
            element={(
              <ProtectedRoute requiredRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            )}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
