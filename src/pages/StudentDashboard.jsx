
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

import {
  LayoutDashboard,
  BookOpen,
  CalendarCheck,
  GraduationCap,
  FileText,
  Bell,
  UserRound,
  TrendingUp,
  AlertTriangle,
  Download,
  Search,
  Menu,
  X
} from 'lucide-react';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar
} from 'recharts';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

import '../App.css';

const performanceData = [
  { exam: 'Test 1', marks: 65 },
  { exam: 'Test 2', marks: 72 },
  { exam: 'Test 3', marks: 78 },
  { exam: 'Test 4', marks: 85 }
];

function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [attendanceLoading, setAttendanceLoading] = useState(true);
  const [courseList, setCourseList] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  // Fetch student profile and attendance from Supabase
  useEffect(() => {
    async function fetchStudent() {
      try {
       const { data: { user }, error: authError } =
  await supabase.auth.getUser();

if (authError || !user) {
  console.error('Please log in first');
  return;
}

const { data, error } = await supabase
  .from('students')
  .select('*')
  .eq('auth_user_id', user.id)
  .maybeSingle();

if (error || !data) {
  console.error('Student profile not found:', error);
  return;
}

setStudent(data);

        setStudent(data);
        console.log('Student profile:', data);

        const { data: attendanceData, error: attendanceError } = await supabase
          .from('attendance')
          .select(`
            id,
            total_classes,
            attended_classes,
            attendance_percentage,
            courses (
              course_name,
              course_code
            )
          `)
          .eq('student_id', data.id);

        if (attendanceError) {
          console.error('Error fetching attendance:', attendanceError.message);
        } else {
          setAttendance(attendanceData || []);
          console.log('Attendance from Supabase:', attendanceData);
        }
      } catch (error) {
        console.error('Unexpected error fetching student data:', error);
      } finally {
        setAttendanceLoading(false);
      }
    }

    fetchStudent();
  }, []);

  // Fetch courses from Supabase
  useEffect(() => {
    async function fetchCourses() {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('semester', 3)
        .order('course_code');

      if (error) {
        console.error('Error fetching courses:', error.message);
        return;
      }

      setCourseList(data || []);
      console.log('Courses from Supabase:', data);
    }

    fetchCourses();
  }, []);

  const studentName = student?.full_name || 'Loading...';
  const department = student?.department || 'Loading...';
  const semester = student?.semester ?? '...';
  const studentInitial =
    student?.full_name?.charAt(0).toUpperCase() || 'S';

  // Convert Supabase attendance records into values used by the dashboard
  const attendanceRows = attendance.map(item => {
    const totalClasses = Number(item.total_classes) || 0;
    const attendedClasses = Number(item.attended_classes) || 0;

    return {
      id: item.id,
      code: item.courses?.course_code || 'N/A',
      name: item.courses?.course_name || 'Unknown course',
      totalClasses,
      attendedClasses,
      percentage: totalClasses > 0
        ? Number(((attendedClasses / totalClasses) * 100).toFixed(1))
        : 0
    };
  });

  const totalClasses = attendanceRows.reduce(
    (sum, item) => sum + item.totalClasses, 0
  );
  const totalAttended = attendanceRows.reduce(
    (sum, item) => sum + item.attendedClasses, 0
  );

  // Weighted overall attendance across all recorded classes
  const overallAttendance = totalClasses > 0
    ? Math.round((totalAttended / totalClasses) * 100)
    : 0;

  const lowAttendance = attendanceRows.filter(
    course => course.percentage < 75
  );

  const attendanceChartData = attendanceRows.map(course => ({
    subject: course.code,
    attendance: course.percentage
  }));

  const getCourseAttendance = courseCode =>
    attendanceRows.find(item => item.code === courseCode);

  // Download academic report
  const downloadReport = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text('EduSync - Student Academic Report', 14, 20);

    doc.setFontSize(11);
    doc.text(`Student: ${student?.full_name || 'Loading...'}`, 14, 32);
    doc.text(`Department: ${student?.department || 'Loading...'}`, 14, 40);
    doc.text(`Semester: ${student?.semester ?? '...'}`, 14, 48);

    autoTable(doc, {
      startY: 58,
      head: [['Course Code', 'Course Name', 'Credits', 'Attendance']],
      body: courseList.map(course => {
        const courseAttendance = getCourseAttendance(course.course_code);
        return [
          course.course_code,
          course.course_name,
          course.credits,
          courseAttendance ? `${courseAttendance.percentage}%` : 'No data'
        ];
      })
    });

    doc.save('EduSync-Student-Report.pdf');
  };

  return (
    <div className="dashboard-layout">

      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={25} />
          </div>

          <span>EduSync</span>

          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
          >
            <X />
          </button>
        </div>

        <div className="nav-label">MAIN MENU</div>

        <nav className="sidebar-nav">
          <a
            href="#overview"
            className="nav-item active"
            onClick={() => setMenuOpen(false)}
          >
            <LayoutDashboard size={19} /> Dashboard
          </a>

          <a
            href="#courses"
            className="nav-item"
            onClick={() => setMenuOpen(false)}
          >
            <BookOpen size={19} /> My Courses
          </a>

          <a
            href="#attendance"
            className="nav-item"
            onClick={() => setMenuOpen(false)}
          >
            <CalendarCheck size={19} /> Attendance
          </a>

          <a
            href="#performance"
            className="nav-item"
            onClick={() => setMenuOpen(false)}
          >
            <TrendingUp size={19} /> Performance
          </a>

          <a
            href="#reports"
            className="nav-item"
            onClick={() => setMenuOpen(false)}
          >
            <FileText size={19} /> Reports
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="student-mini">
            <div className="avatar">{studentInitial}</div>

            <div>
              <strong>{studentName}</strong>
              <span>Semester {semester}</span>
            </div>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="main-content">

        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu />
          </button>

          <div className="search-box">
            <Search size={18} />
            <input placeholder="Search courses, reports..." />
          </div>

          <div className="topbar-right">
            <button
              className="notification-button"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span />
            </button>

            <div className="top-profile">
              <div className="avatar">{studentInitial}</div>

              <div>
                <strong>{studentName}</strong>
                <span>Student</span>
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-content" id="overview">

          <section className="welcome-section">
            <div>
              <p className="eyebrow">STUDENT PORTAL</p>

              <h1>
                Welcome back, {student?.full_name || 'Student'}! 👋
              </h1>

              <p>
                Here's what's happening with your academics today.
              </p>
            </div>

            <button
              className="report-button"
              onClick={downloadReport}
            >
              <Download size={17} /> Download Report
            </button>
          </section>

          <section className="profile-banner">
            <div className="profile-avatar">
              <UserRound size={34} />
            </div>

            <div className="profile-info">
              <h2>{studentName}</h2>
              <p>{department}</p>

              <div className="profile-tags">
                <span>Semester {semester}</span>

                <span>
                  Student ID: {student?.id
                    ? student.id.slice(0, 8).toUpperCase()
                    : '...'}
                </span>
              </div>
            </div>

            <div className="profile-status">
              <span className="status-dot" /> Active Student
            </div>
          </section>

          <section className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon blue">
                <CalendarCheck />
              </div>

              <p>Overall Attendance</p>
              <h2>{attendanceLoading ? '...' : `${overallAttendance}%`}</h2>
              <span className="stat-note">Across all subjects</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">
                <GraduationCap />
              </div>

              <p>Average Marks</p>
              <h2>78%</h2>
              <span className="stat-note">Internal assessments</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <BookOpen />
              </div>

              <p>Enrolled Courses</p>
              <h2>{courseList.length}</h2>
              <span className="stat-note">Current semester</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">
                <AlertTriangle />
              </div>

              <p>Low Attendance</p>
              <h2>{attendanceLoading ? '...' : lowAttendance.length}</h2>
              <span className="stat-note">Subjects below 75%</span>
            </div>

          </section>

          <section className="charts-grid">

            <div className="panel" id="attendance">
              <div className="panel-heading">
                <div>
                  <h3>Subject-wise Attendance</h3>
                  <p>Attendance percentage by subject</p>
                </div>

                <CalendarCheck size={20} />
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceChartData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />

                    <XAxis dataKey="subject" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />

                    <Bar
                      dataKey="attendance"
                      fill="#4f46e5"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="panel" id="performance">
              <div className="panel-heading">
                <div>
                  <h3>Academic Performance</h3>
                  <p>Internal assessment progress</p>
                </div>

                <TrendingUp size={20} />
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />

                    <XAxis dataKey="exam" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey="marks"
                      stroke="#10b981"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

          </section>

          <section className="panel courses-panel" id="courses">
            <div className="panel-heading">
              <div>
                <h3>Enrolled Courses</h3>
                <p>Your current semester subjects</p>
              </div>

              <BookOpen size={20} />
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Course Code</th>
                    <th>Subject</th>
                    <th>Credits</th>
                    <th>Attendance</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {courseList.length > 0 ? (
                    courseList.map(course => {
                      const courseAttendance = getCourseAttendance(course.course_code);

                      return (
                        <tr key={course.id}>
                          <td>{course.course_code}</td>
                          <td>{course.course_name}</td>
                          <td>{course.credits}</td>
                          <td>
                            {attendanceLoading
                              ? 'Loading...'
                              : courseAttendance
                                ? `${courseAttendance.percentage}%`
                                : 'No data'}
                          </td>
                          <td>
                            {attendanceLoading ? (
                              'Loading...'
                            ) : courseAttendance ? (
                              <span className={`course-status ${courseAttendance.percentage < 75 ? 'danger' : 'safe'}`}>
                                {courseAttendance.percentage < 75 ? 'Low' : 'Good'}
                              </span>
                            ) : (
                              'N/A'
                            )}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="5">
                        No courses found for this semester.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="panel warning-panel">
            <div className="panel-heading">
              <div>
                <h3>Attendance Alerts</h3>
                <p>Subjects requiring your attention</p>
              </div>

              <Bell size={20} />
            </div>

            {attendanceLoading ? (
              <p className="no-warning">Loading attendance records...</p>
            ) : lowAttendance.length === 0 ? (
              <p className="no-warning">
                {attendanceRows.length === 0
                  ? 'No attendance records found.'
                  : 'All subjects meet the attendance requirement.'}
              </p>
            ) : (
              lowAttendance.map(course => (
                <div className="warning-item" key={course.id}>
                  <AlertTriangle size={20} />
                  <div>
                    <strong>{course.name}</strong>
                    <p>
                      Attendance is {course.percentage}%.
                      Minimum required is 75%.
                    </p>
                  </div>
                </div>
              ))
            )}
          </section>

          <section className="panel reports-panel" id="reports">
            <div>
              <h3>Academic Reports</h3>
              <p>
                Download your student academic report as a PDF.
              </p>
            </div>

            <button
              className="report-button"
              onClick={downloadReport}
            >
              <Download size={17} /> Download PDF
            </button>
          </section>

          <footer className="dashboard-footer">
            © 2026 EduSync Student Management System
          </footer>

        </div>
      </main>
    </div>
  );
}

export default StudentDashboard;
