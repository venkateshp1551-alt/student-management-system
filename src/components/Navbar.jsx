import { useState } from 'react'
import {
  Bell,
  GraduationCap,
  LogOut,
  Menu,
  Search,
  X,
} from 'lucide-react'
import './Navbar.css'

function getDisplayName(user) {
  return user?.full_name || user?.name || user?.email?.split('@')[0] || 'Campus user'
}

function getInitials(name) {
  return name
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

function Navbar({
  pageTitle = 'Dashboard',
  title,
  user,
  onLogout,
  onSearch,
  onMenuToggle,
  mobileMenuOpen = false,
}) {
  const [query, setQuery] = useState('')
  const displayName = getDisplayName(user)
  const role = user?.role || 'Campus'

  function handleSearch(event) {
    event.preventDefault()
    onSearch?.(query.trim())
  }

  return (
    <header className="edusync-navbar">
      <div className="edusync-navbar-heading">
        <button
          className="edusync-mobile-menu"
          type="button"
          onClick={onMenuToggle}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className="edusync-mobile-brand" aria-label="EduSync">
          <span><GraduationCap size={19} /></span>
          <strong>Edu<span>Sync</span></strong>
        </div>
        <h1 className="edusync-page-title">{title || pageTitle}</h1>
      </div>

      <div className="edusync-navbar-actions">
        <form className="edusync-search" role="search" onSubmit={handleSearch}>
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search"
            placeholder="Search anything..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <kbd>⌘ K</kbd>
        </form>

        <button
          className="edusync-notification-button"
          type="button"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={19} />
          <span className="edusync-notification-dot" />
        </button>

        <div className="edusync-user-profile">
          <span className="edusync-user-avatar">{getInitials(displayName)}</span>
          <span className="edusync-user-details">
            <strong>{displayName}</strong>
            <small>{role}</small>
          </span>
        </div>

        <button
          className="edusync-logout-button"
          type="button"
          onClick={onLogout}
          aria-label="Log out"
          title="Log out"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  )
}

export default Navbar
