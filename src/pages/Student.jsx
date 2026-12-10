import { useStore, downloadCSV } from "../store.jsx";
import { Card, Table, Bar } from "../components.jsx";
// Student dashboard, profile, marks, charts, reports (Pavan Desai)
export function Student({ tab }) {
  const { db, user, pct } = useStore();
  const my = db.courses.map(c => {
    const m = db.marks.find(x => x.studentId === user.id && x.courseId === c.id) || {};
    const total = (m.internal1 || 0) + (m.internal2 || 0) + (m.assignment || 0);
    return { c, m, total, pct: Math.round(total / 60 * 100), att: pct(user.id, c.id) };
  });
  const avg = my.length ? Math.round(my.reduce((a, x) => a + x.pct, 0) / my.length) : 0;
  const grade = p => p >= 80 ? "A" : p >= 65 ? "B" : p >= 50 ? "C" : "D";
  const head = ["Course", "Internal 1 /25", "Internal 2 /25", "Assignment /10", "Total /60", "Grade"];
  const rows = my.map(x => [x.c.name, x.m.internal1, x.m.internal2, x.m.assignment, x.total, grade(x.pct)]);
  if (tab === "Profile & Courses") return (<>
    <div className="profile"><div className="avatar">{user.name[0]}</div><div><h3>{user.name}</h3><p>{user.email}</p></div></div>
    <Table head={["Code", "Course"]} rows={db.courses.map(c => [c.code, c.name])} /></>);
  if (tab === "Marks & Results") return <Table head={head} rows={rows} />;
  if (tab === "Performance") return (<><h3>Marks %</h3>{my.map(x => <Bar key={x.c.id} label={x.c.name} value={x.pct} />)}
    <h3>Attendance %</h3>{my.map(x => <Bar key={x.c.id} label={x.c.name} value={x.att} />)}</>);
  if (tab === "Reports") return (<><p>Download your academic report.</p>
    <button className="btn" onClick={() => downloadCSV("my-report.csv", [["Course", "Total /60", "Marks %", "Attendance %", "Grade"], ...my.map(x => [x.c.name, x.total, x.pct, x.att, grade(x.pct)])])}>Download report (CSV)</button></>);
  return (<><div className="stats"><Card label="Courses" value={my.length} /><Card label="Average marks" value={avg + "%"} />
    <Card tone={pct(user.id) < 75 ? "warn" : ""} label="Overall attendance" value={pct(user.id) + "%"} /></div>
    {pct(user.id) < 75 && <div className="alert">⚠ Your attendance is below 75%.</div>}
    <Table head={["Course", "Marks %", "Attendance"]} rows={my.map(x => [x.c.name, x.pct + "%", x.att + "%"])} /></>);
}
