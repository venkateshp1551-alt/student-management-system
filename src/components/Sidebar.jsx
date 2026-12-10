import {
  BookOpen,
  ClipboardCheck,
  FileBarChart,
  GraduationCap,
  LayoutDashboard,
  Settings,
  UserRound,
  Users,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const allItems = [
  { label: 'Dashboard', path: 'dashboard', icon: LayoutDashboard, roles: ['admin', 'faculty', 'student'] },
  { label: 'Students', path: 'students', icon: Users, roles: ['admin', 'faculty'] },
  { label: 'Faculty', path: 'faculty', icon: UserRound, roles: ['admin'] },
  { label: 'Courses', path: 'courses', icon: BookOpen, roles: ['admin', 'faculty', 'student'] },
  { label: 'Attendance', path: 'attendance', icon: ClipboardCheck, roles: ['admin', 'faculty', 'student'] },
  { label: 'Academic Records', path: 'academic-records', icon: GraduationCap, roles: ['admin', 'faculty', 'student'] },
  { label: 'Reports', path: 'reports', icon: FileBarChart, roles: ['admin', 'faculty', 'student'] },
  { label: 'Settings', path: 'settings', icon: Settings, roles: ['admin', 'faculty', 'student'] },
]

function getRoleBase(role) {
  const normalizedRole = String(role || '').toLowerCase()
  if (normalizedRole === 'admin' || normalizedRole === 'administrator') return 'admin'
  if (normalizedRole === 'faculty' || normalizedRole === 'teacher') return 'faculty'
  if (normalizedRole === 'student') return 'student'
  return null
}

function Sidebar({
  role = 'Admin',
  collapsed = false,
  mobileOpen = false,
  onToggle,
  onClose,
}) {
  const roleBase = getRoleBase(role)
  const menuItems = roleBase
    ? allItems.filter((item) => item.roles.includes(roleBase))
    : []

  return (
    <aside
      className={[
        'edusync-sidebar',
        collapsed ? 'is-collapsed' : '',
        mobileOpen ? 'is-mobile-open' : '',
      ].filter(Boolean).join(' ')}
      aria-label="Dashboard sidebar"
    >
      <div className="edusync-sidebar-brand-row">
        <a className="edusync-sidebar-brand" href="/" aria-label="EduSync home">
          <span className="edusync-sidebar-brand-mark"><GraduationCap size={22} /></span>
          <span className="edusync-sidebar-brand-name">Edu<span>Sync</span></span>
        </a>
        <button
          className="edusync-sidebar-collapse"
          type="button"
          onClick={onToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>

      <div className="edusync-sidebar-section-label">WORKSPACE</div>
      <nav className="edusync-sidebar-nav" aria-label={`${roleBase || 'User'} dashboard navigation`}>
        {menuItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={`/${roleBase}/${path}`}
            end={path === 'dashboard'}
            className={({ isActive }) => `edusync-sidebar-link${isActive ? ' is-active' : ''}`}
            onClick={onClose}
            title={collapsed ? label : undefined}
          >
            <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="edusync-sidebar-footer">
        <div className="edusync-sidebar-help-icon"><GraduationCap size={17} /></div>
        <div className="edusync-sidebar-help-copy">
          <strong>EduSync Campus</strong>
          <span>{roleBase ? `${roleBase[0].toUpperCase()}${roleBase.slice(1)} workspace` : 'Workspace'}</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
