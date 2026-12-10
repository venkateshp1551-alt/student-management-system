import {
  ArrowUpRight,
  BookOpen,
  CalendarCheck2,
  ClipboardCheck,
  Clock3,
  Users,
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

const facultyPreview = {
  assignedCourses: 4,
  totalStudents: 126,
  todayAttendance: '89%',
  attendanceOverview: [
    { day: 'Mon', attendance: 88 },
    { day: 'Tue', attendance: 92 },
    { day: 'Wed', attendance: 84 },
    { day: 'Thu', attendance: 91 },
    { day: 'Fri', attendance: 89 },
    { day: 'Sat', attendance: 94 },
  ],
  activities: [
    { title: 'Attendance saved', detail: 'Data Structures · Semester 4', time: '9:42 AM', type: 'attendance' },
    { title: 'Marks updated', detail: 'Internal Assessment 2 · 32 students', time: 'Yesterday', type: 'marks' },
    { title: 'New course assignment', detail: 'Computer Networks · Semester 5', time: 'Monday', type: 'course' },
  ],
  courses: [
    { code: 'CS204', name: 'Data Structures', students: 42, schedule: 'Today · 10:00 AM' },
    { code: 'CS310', name: 'Computer Networks', students: 36, schedule: 'Today · 1:30 PM' },
    { code: 'CS215', name: 'Database Systems', students: 48, schedule: 'Tomorrow · 9:00 AM' },
  ],
}

const facultyActivityIcons = {
  attendance: ClipboardCheck,
  marks: CalendarCheck2,
  course: BookOpen,
}

function FacultyDashboard({ data, user, onLogout, onSearch }) {
  const isSampleData = data?.isSampleData ?? !data
  const dashboardData = data ?? facultyPreview
  const attendance = dashboardData.attendanceOverview ?? []
  const activities = dashboardData.activities ?? []
  const courses = dashboardData.courses ?? []
  const todayAttendance = typeof dashboardData.todayAttendance === 'number'
    ? `${dashboardData.todayAttendance}%`
    : dashboardData.todayAttendance ?? '—'

  return (
    <DashboardLayout role="Faculty" user={user || { full_name: 'Faculty Member', role: 'Faculty' }} title="Faculty Dashboard" onLogout={onLogout} onSearch={onSearch}>
      <div className="dash-page">
        <div className="dash-welcome-row">
          <div>
            <p className="dash-eyebrow">FACULTY WORKSPACE</p>
            <h2>Good morning, {user?.full_name?.split(' ')[0] || 'Faculty'}</h2>
            <p className="dash-subtitle">Your courses and classroom activity at a glance.</p>
          </div>
          <span className="dash-date-label"><Clock3 size={15} /> Today’s overview</span>
        </div>

        {isSampleData && <div className="dash-preview-notice">Preview sample data — not live course or attendance data</div>}

        <section className="dash-stats-grid faculty-stats-grid" aria-label="Faculty statistics">
          <article className="dash-stat-card">
            <div className="dash-stat-icon tone-blue"><BookOpen size={20} /></div>
            <div className="dash-stat-meta"><span>Assigned Courses</span><strong>{dashboardData.assignedCourses ?? '—'}</strong><small>Active this semester</small></div>
            <span className="dash-stat-trend"><ArrowUpRight size={14} /> Courses</span>
          </article>
          <article className="dash-stat-card">
            <div className="dash-stat-icon tone-violet"><Users size={20} /></div>
            <div className="dash-stat-meta"><span>Total Students</span><strong>{dashboardData.totalStudents ?? '—'}</strong><small>Across your courses</small></div>
            <span className="dash-stat-trend"><ArrowUpRight size={14} /> Enrolled</span>
          </article>
          <article className="dash-stat-card">
            <div className="dash-stat-icon tone-green"><CalendarCheck2 size={20} /></div>
            <div className="dash-stat-meta"><span>Today’s Attendance</span><strong>{todayAttendance}</strong><small>Across today’s classes</small></div>
            <span className="dash-stat-trend"><ArrowUpRight size={14} /> Today</span>
          </article>
        </section>

        <section className="dash-main-grid faculty-main-grid">
          <article className="dash-panel dash-chart-panel">
            <div className="dash-panel-heading">
              <div>
                <h3>Attendance overview</h3>
                <p>Weekly average across assigned courses</p>
              </div>
              <span className="dash-chart-legend"><i /> Attendance</span>
            </div>
            <div className="dash-chart-area">
              {attendance.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={attendance} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="facultyAttendanceFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#16a34a" stopOpacity={0.18} />
                        <stop offset="95%" stopColor="#16a34a" stopOpacity={0.01} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#edf1f6" strokeDasharray="4 5" vertical={false} />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#8a98a9', fontSize: 12 }} dy={10} />
                    <YAxis domain={[60, 100]} axisLine={false} tickLine={false} tick={{ fill: '#8a98a9', fontSize: 11 }} tickFormatter={(value) => `${value}%`} />
                    <Tooltip formatter={(value) => [`${value}%`, 'Attendance']} contentStyle={{ border: '1px solid #e6ecf3', borderRadius: 9, boxShadow: '0 8px 20px rgba(15,23,42,.08)' }} />
                    <Area type="monotone" dataKey="attendance" stroke="#16a34a" strokeWidth={3} fill="url(#facultyAttendanceFill)" activeDot={{ r: 5, strokeWidth: 0 }} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : <div className="dash-empty-state">Attendance overview will appear when data is available.</div>}
            </div>
          </article>

          <article className="dash-panel dash-activities-panel">
            <div className="dash-panel-heading">
              <div><h3>Recent activities</h3><p>Your latest classroom updates</p></div>
              <span className="dash-panel-context">Latest</span>
            </div>
            <div className="dash-activity-list">
              {activities.length ? activities.map((activity, index) => {
                const Icon = facultyActivityIcons[activity.type] || ClipboardCheck
                return (
                  <div className="dash-activity-item" key={`${activity.title}-${index}`}>
                    <span className={`dash-activity-icon activity-${activity.type || 'attendance'}`}><Icon size={16} /></span>
                    <div className="dash-activity-copy"><strong>{activity.title}</strong><span>{activity.detail}</span></div>
                    <time>{activity.time}</time>
                  </div>
                )
              }) : <div className="dash-empty-state">No recent activities to show.</div>}
            </div>
          </article>
        </section>

        <section className="dash-panel dash-courses-panel">
          <div className="dash-panel-heading">
            <div><h3>Assigned courses</h3><p>Courses in your current teaching schedule</p></div>
            <span className="dash-panel-context">This semester</span>
          </div>
          <div className="dash-course-grid">
            {courses.length ? courses.map((course) => (
              <article className="dash-course-card" key={course.code}>
                <span className="dash-course-code">{course.code}</span>
                <h4>{course.name}</h4>
                <div className="dash-course-meta"><span><Users size={14} /> {course.students} students</span><span><Clock3 size={14} /> {course.schedule}</span></div>
              </article>
            )) : <div className="dash-empty-state">Assigned courses will appear here.</div>}
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}

export default FacultyDashboard
