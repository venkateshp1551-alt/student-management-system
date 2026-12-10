import { useState } from 'react'
import Navbar from './Navbar.jsx'
import Sidebar from './Sidebar.jsx'
import './DashboardLayout.css'

function DashboardLayout({
  children,
  role = 'Admin',
  user,
  title = 'Dashboard',
  onLogout,
  onSearch,
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  function closeMobileMenu() {
    setMobileMenuOpen(false)
  }

  return (
    <div className={`edusync-dashboard-layout${sidebarCollapsed ? ' sidebar-collapsed' : ''}`}>
      <Sidebar
        role={role}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        onToggle={() => setSidebarCollapsed((collapsed) => !collapsed)}
        onClose={closeMobileMenu}
      />
      {mobileMenuOpen && (
        <button
          className="edusync-sidebar-backdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
        />
      )}
      <div className="edusync-dashboard-main">
        <Navbar
          title={title}
          user={user || { role }}
          onLogout={onLogout}
          onSearch={onSearch}
          mobileMenuOpen={mobileMenuOpen}
          onMenuToggle={() => setMobileMenuOpen((open) => !open)}
        />
        <main className="edusync-dashboard-content">{children}</main>
      </div>
    </div>
  )
}

export default DashboardLayout
