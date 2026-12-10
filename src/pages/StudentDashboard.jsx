import {
  ArrowUpRight,
  BookOpen,
  CalendarCheck2,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  UserRound,
} from 'lucide-react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import DashboardLayout from '../components/DashboardLayout.jsx'
import './Dashboard.css'

const studentPreview = {
  student: {
    fullName: 'Aarav Sharma',
    srn: 'SRN2024CS018',
    department: 'Computer Science',
    semester: 'Semester 4',
    email: 'aarav.sharma@campus.edu',
  },
  enrolledCourses: 6,
  attendancePercentage: '88%',
  internalMarks: '82 / 100',
  academicPerformance: [
    { term: 'Sem 1', score: 72 },
    { term: 'Sem 2', score: 76 },
    { term: 'Sem 3', score: 79 },
    { term: 'Sem 4', score: 84 },
  ],
  courses: [
    { code: 'CS204', name: 'Data Structures', attendance: '92%', marks: '86 / 100' },
    { code: 'CS215', name: 'Database Systems', attendance: '88%', marks: '81 / 100' },
    { code: 'MA202', name: 'Discrete Mathematics', attendance: '84%', marks: '78 / 100' },
  ],
  activities: [
    { title: 'Internal assessment published', detail: 'Data Structures · 86 out of 100', time: 'Today', type: 'marks' },
    { title: 'Attendance updated', detail: 'Database Systems · Present', time: 'Yesterday', type: 'attendance' },
    { title: 'New course material available', detail: 'Discrete Mathematics · Unit 4', time: '2 days ago', type: 'course' },
  ],
}

const studentActivityIcons = {
  marks: FileCheck2,
  attendance: CalendarCheck2,
  course: BookOpen,
}

function StudentDashboard({ data, user, onLogout, onSearch }) {
  const isSampleData = data?.isSampleData ?? !data
  const dashboardData = data ?? studentPreview
  const student = dashboardData.student ?? {}
  const performance = dashboardData.academicPerformance ?? []
  const courses = dashboardData.courses ?? []
  const activities = dashboardData.activities ?? []
  const attendancePercentage = typeof dashboardData.attendancePercentage === 'number'
    ? `${dashboardData.attendancePercentage}%`
    : dashboardData.attendancePercentage ?? '—'
  const displayName = student.fullName || user?.full_name || 'Student'
  const dashboardUser = user || { full_name: displayName, role: 'Student' }

  return (
    <DashboardLayout role="Student" user={dashboardUser} title="Student Dashboard" onLogout={onLogout} onSearch={onSearch}>
      <div className="dash-page">
        <div className="dash-welcome-row">
          <div>
            <p className="dash-eyebrow">STUDENT WORKSPACE</p>
            <h2>Welcome back, {displayName.split(' ')[0]}</h2>
            <p className="dash-subtitle">Here’s a snapshot of your academic journey.</p>
          </div>
          <span className="dash-date-label"><GraduationCap size={15} /> {student.semester || 'Your semester'}</span>
        </div>

        {isSampleData && <div className="dash-preview-notice">Preview sample data — not live student records</div>}

        <section className="dash-panel dash-student-profile">
          <div className="dash-student-avatar"><UserRound size={25} /></div>
          <div className="dash-student-details">
            <span className="dash-eyebrow">STUDENT PROFILE</span>
            <h3>{displayName}</h3>
            <div className="dash-student-meta">
              <span>{student.srn || 'SRN not provided'}</span>
              <i />
              <span>{student.department || 'Department not provided'}</span>
              <i />
              <span>{student.semester || 'Semester not provided'}</span>
            </div>
          </div>
          <span className="dash-profile-status"><i /> Active student</span>
        </section>

        <section className="dash-stats-grid student-stats-grid" aria-label="Academic statistics">
          <article className="dash-stat-card">
            <div className="dash-stat-icon tone-blue"><BookOpen size={20} /></div>
            <div className="dash-stat-meta"><span>Enrolled Courses</span><strong>{dashboardData.enrolledCourses ?? '—'}</strong><small>Current semester</small></div>
            <span className="dash-stat-trend"><ArrowUpRight size={14} /> Courses</span>
          </article>
          <article className="dash-stat-card">
            <div className="dash-stat-icon tone-green"><ClipboardCheck size={20} /></div>
            <div className="dash-stat-meta"><span>Attendance</span><strong>{attendancePercentage}</strong><small>Across enrolled courses</small></div>
            <span className="dash-stat-trend"><ArrowUpRight size={14} /> Overall</span>
          </article>
          <article className="dash-stat-card">
            <div className="dash-stat-icon tone-orange"><FileCheck2 size={20} /></div>
            <div className="dash-stat-meta"><span>Internal Marks</span><strong>{dashboardData.internalMarks ?? '—'}</strong><small>Current assessment</small></div>
            <span className="dash-stat-trend"><ArrowUpRight size={14} /> Results</span>
          </article>
        </section>

        <section className="dash-main-grid student-main-grid">
          <article className="dash-panel dash-chart-panel">
            <div className="dash-panel-heading">
              <div><h3>Academic performance</h3><p>Your progress across semesters</p></div>
              <span className="dash-chart-legend"><i className="legend-violet" /> Performance</span>
            </div>
            <div className="dash-chart-area">
              {performance.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performance} margin={{ top: 10, right: 16, left: -18, bottom: 0 }}>
                    <CartesianGrid stroke="#edf1f6" strokeDasharray="4 5" vertical={false} />
                    <XAxis dataKey="term" axisLine={false} tickLine={false} tick={{ fill: '#8a98a9', fontSize: 12 }} dy={10} />
                    <YAxis domain={[50, 100]} axisLine={false} tickLine={false} tick={{ fill: '#8a98a9', fontSize: 11 }} tickFormatter={(value) => `${value}%`} />
                    <Tooltip formatter={(value) => [`${value}%`, 'Performance']} contentStyle={{ border: '1px solid #e6ecf3', borderRadius: 9, boxShadow: '0 8px 20px rgba(15,23,42,.08)' }} />
                    <Line type="monotone" dataKey="score" stroke="#7c3aed" strokeWidth={3} dot={{ r: 4, fill: '#7c3aed', stroke: '#fff', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : <div className="dash-empty-state">Academic performance will appear when data is available.</div>}
            </div>
          </article>

          <article className="dash-panel dash-activities-panel">
            <div className="dash-panel-heading">
              <div><h3>Recent academic activities</h3><p>Recent updates for your studies</p></div>
              <span className="dash-panel-context">Latest</span>
            </div>
            <div className="dash-activity-list">
              {activities.length ? activities.map((activity, index) => {
                const Icon = studentActivityIcons[activity.type] || FileCheck2
                return (
                  <div className="dash-activity-item" key={`${activity.title}-${index}`}>
                    <span className={`dash-activity-icon activity-${activity.type || 'marks'}`}><Icon size={16} /></span>
                    <div className="dash-activity-copy"><strong>{activity.title}</strong><span>{activity.detail}</span></div>
                    <time>{activity.time}</time>
                  </div>
                )
              }) : <div className="dash-empty-state">No recent academic activities.</div>}
            </div>
          </article>
        </section>

        <section className="dash-panel dash-courses-panel">
          <div className="dash-panel-heading">
            <div><h3>Enrolled courses</h3><p>Quick overview of your current subjects</p></div>
            <span className="dash-panel-context">This semester</span>
          </div>
          <div className="dash-course-grid student-course-grid">
            {courses.length ? courses.map((course) => (
              <article className="dash-course-card" key={course.code}>
                <span className="dash-course-code">{course.code}</span>
                <h4>{course.name}</h4>
                <div className="dash-course-meta"><span><ClipboardCheck size={14} /> Attendance {course.attendance}</span><span><FileCheck2 size={14} /> Internal {course.marks}</span></div>
              </article>
            )) : <div className="dash-empty-state">Your enrolled courses will appear here.</div>}
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}

export default StudentDashboard
