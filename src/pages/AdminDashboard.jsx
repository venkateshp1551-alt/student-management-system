import {
  ArrowUpRight,
  BookOpen,
  Building2,
  ClipboardCheck,
  GraduationCap,
  Users,
  UserRound,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import DashboardLayout from '../components/DashboardLayout.jsx'
import './Dashboard.css'

const adminPreview = {
  totalStudents: '2,480',
  totalFaculty: '142',
  totalCourses: '38',
  totalDepartments: '12',
  overallAttendance: '92.4%',
  attendanceOverview: [
    { month: 'Jan', attendance: 84, target: 85 },
    { month: 'Feb', attendance: 88, target: 85 },
    { month: 'Mar', attendance: 86, target: 85 },
    { month: 'Apr', attendance: 90, target: 85 },
    { month: 'May', attendance: 89, target: 85 },
    { month: 'Jun', attendance: 93, target: 85 },
    { month: 'Jul', attendance: 92, target: 85 },
  ],
  activities: [
    { title: 'New students enrolled', detail: '24 student profiles added', time: '10 min ago', type: 'student' },
    { title: 'Attendance report generated', detail: 'Computer Science · Semester 4', time: '32 min ago', type: 'report' },
    { title: 'Course schedule updated', detail: 'Data Structures · Room B204', time: '1 hr ago', type: 'course' },
    { title: 'Faculty profile updated', detail: 'Dr. Ananya Rao · Engineering', time: '2 hrs ago', type: 'faculty' },
  ],
}

const adminStats = [
  { key: 'totalStudents', label: 'Total Students', icon: Users, tone: 'blue', note: 'Across all semesters' },
  { key: 'totalFaculty', label: 'Total Faculty', icon: UserRound, tone: 'violet', note: 'Teaching staff' },
  { key: 'totalCourses', label: 'Total Courses', icon: BookOpen, tone: 'orange', note: 'Active this term' },
  { key: 'totalDepartments', label: 'Departments', icon: Building2, tone: 'green', note: 'Academic units' },
]

const activityIcons = {
  student: Users,
  report: ClipboardCheck,
  course: BookOpen,
  faculty: GraduationCap,
}

function AdminDashboard({ data, user, onLogout, onSearch }) {
  const isSampleData = data?.isSampleData ?? !data
  const dashboardData = data ?? adminPreview
  const attendance = dashboardData.attendanceOverview ?? []
  const activities = dashboardData.activities ?? []
  const attendanceValue = dashboardData.overallAttendance
  const attendanceLabel = typeof attendanceValue === 'number' ? `${attendanceValue}%` : attendanceValue || '—'
  const attendanceWidth = typeof attendanceValue === 'number'
    ? `${attendanceValue}%`
    : attendanceValue || '0%'

  return (
    <DashboardLayout role="Admin" user={user || { full_name: 'Campus Administrator', role: 'Admin' }} title="Admin Dashboard" onLogout={onLogout} onSearch={onSearch}>
      <div className="dash-page">
        <div className="dash-welcome-row">
          <div>
            <p className="dash-eyebrow">INSTITUTION OVERVIEW</p>
            <h2>Welcome back, {user?.full_name?.split(' ')[0] || 'Administrator'}</h2>
            <p className="dash-subtitle">Here’s what’s happening across your campus today.</p>
          </div>
          <span className="dash-date-label">Academic year 2025–26</span>
        </div>

        {isSampleData && <div className="dash-preview-notice">Preview sample data — not live institution data</div>}

        <section className="dash-stats-grid" aria-label="Institution statistics">
          {adminStats.map(({ key, label, icon: Icon, tone, note }) => (
            <article className="dash-stat-card" key={key}>
              <div className={`dash-stat-icon tone-${tone}`}><Icon size={20} /></div>
              <div className="dash-stat-meta">
                <span>{label}</span>
                <strong>{dashboardData[key] ?? '—'}</strong>
                <small>{note}</small>
              </div>
              <span className="dash-stat-trend"><ArrowUpRight size={14} /> Overview</span>
            </article>
          ))}
          <article className="dash-stat-card dash-stat-attendance">
            <div className="dash-stat-icon tone-teal"><ClipboardCheck size={20} /></div>
            <div className="dash-stat-meta">
              <span>Overall Attendance</span>
              <strong>{attendanceLabel}</strong>
              <small>Campus-wide average</small>
            </div>
            <span className="dash-attendance-progress"><i style={{ width: attendanceWidth }} /></span>
          </article>
        </section>

        <section className="dash-main-grid">
          <article className="dash-panel dash-chart-panel">
            <div className="dash-panel-heading">
              <div>
                <h3>Attendance overview</h3>
                <p>Campus attendance trend by month</p>
              </div>
              <span className="dash-chart-legend"><i /> Attendance</span>
            </div>
            <div className="dash-chart-area">
              {attendance.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={attendance} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="adminAttendanceFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563eb" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0.01} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#edf1f6" strokeDasharray="4 5" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#8a98a9', fontSize: 12 }} dy={10} />
                    <YAxis domain={[60, 100]} axisLine={false} tickLine={false} tick={{ fill: '#8a98a9', fontSize: 11 }} tickFormatter={(value) => `${value}%`} />
                    <Tooltip formatter={(value) => [`${value}%`, 'Attendance']} contentStyle={{ border: '1px solid #e6ecf3', borderRadius: 9, boxShadow: '0 8px 20px rgba(15,23,42,.08)' }} />
                    <Area type="monotone" dataKey="attendance" stroke="#2563eb" strokeWidth={3} fill="url(#adminAttendanceFill)" activeDot={{ r: 5, strokeWidth: 0 }} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : <div className="dash-empty-state">Attendance overview will appear when data is available.</div>}
            </div>
          </article>

          <article className="dash-panel dash-activities-panel">
            <div className="dash-panel-heading">
              <div>
                <h3>Recent activities</h3>
                <p>Latest campus updates</p>
              </div>
              <span className="dash-panel-context">Latest</span>
            </div>
            <div className="dash-activity-list">
              {activities.length ? activities.map((activity, index) => {
                const Icon = activityIcons[activity.type] || ClipboardCheck
                return (
                  <div className="dash-activity-item" key={`${activity.title}-${index}`}>
                    <span className={`dash-activity-icon activity-${activity.type || 'report'}`}><Icon size={16} /></span>
                    <div className="dash-activity-copy">
                      <strong>{activity.title}</strong>
                      <span>{activity.detail}</span>
                    </div>
                    <time>{activity.time}</time>
                  </div>
                )
              }) : <div className="dash-empty-state">No recent activities to show.</div>}
            </div>
          </article>
        </section>
      </div>
    </DashboardLayout>
  )
}

export default AdminDashboard
