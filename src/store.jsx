
import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "./supabase.js";

const mk = (id, role, name, email, password) => ({
  id, role, name, email, password
});

function seed() {
  const users = [
    mk("a1", "admin", "Admin", "admin@edusync.com", "admin123"),
    mk("f1", "faculty", "Dr. Rao", "faculty@edusync.com", "faculty123"),
    mk("s1", "student", "Anil Kumar", "student@edusync.com", "student123"),
    mk("s2", "student", "Meera S", "meera@edusync.com", "student123"),
    mk("s3", "student", "Karan P", "karan@edusync.com", "student123"),
  ];

  const courses = [
    { id: "c1", code: "CS101", name: "Data Structures", facultyId: "f1" },
    { id: "c2", code: "CS102", name: "Database Systems", facultyId: "f1" },
    { id: "c3", code: "CS103", name: "Web Technologies", facultyId: "f1" },
  ];

  const attendance = [];
  const marks = [];

  const sts = users.filter(u => u.role === "student");

  sts.forEach((s, i) => {
    courses.forEach((c, j) => {
      for (let d = 1; d <= 8; d++) {
        attendance.push({
          date: `2026-12-0${d}`,
          courseId: c.id,
          studentId: s.id,
          present: i === 2
            ? (d + j) % 3 !== 0
            : (d + i + j) % 7 !== 0
        });
      }

      marks.push({
        studentId: s.id,
        courseId: c.id,
        internal1: 14 + ((i * 3 + j * 2) % 10),
        internal2: 15 + ((i * 2 + j * 3) % 9),
        assignment: 6 + ((i + j) % 4)
      });
    });
  });

  return { users, courses, attendance, marks };
}

const Ctx = createContext();

export const useStore = () => useContext(Ctx);

export const studentsOf = db =>
  db.users.filter(u => u.role === "student");

export function StoreProvider({ children }) {
  const [db, setDb] = useState(seed);
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function loadAttendance() {
      if (!supabase) return;

      const { data, error } = await supabase
        .from("attendance_records")
        .select("student_id, course_id, attendance_date, present");

      if (error) {
        console.error("Attendance loading error:", error.message);
        return;
      }

      const records = data.map(r => ({
        date: r.attendance_date,
        courseId: r.course_id,
        studentId: r.student_id,
        present: r.present
      }));

      setDb(d => ({
        ...d,
        attendance: records
      }));
    }

    loadAttendance();
  }, []);

  const upd = (k, fn) =>
    setDb(d => ({ ...d, [k]: fn(d[k]) }));

  const uid = () => Math.random().toString(36).slice(2, 8);

  const login = (email, password) => {
    const u = db.users.find(
      x => x.email === email && x.password === password
    );

    if (u) setUser(u);

    return !!u;
  };

  const pct = (sid, cid) => {
    const r = db.attendance.filter(
      a => a.studentId === sid && (!cid || a.courseId === cid)
    );

    return r.length
      ? Math.round(100 * r.filter(a => a.present).length / r.length)
      : 100;
  };

  return (
    <Ctx.Provider value={{ db, upd, user, setUser, login, pct, uid }}>
      {children}
    </Ctx.Provider>
  );
}

export function downloadCSV(name, rows) {
  const csv = rows
    .map(r => r.map(v => `"${v}"`).join(","))
    .join("\n");

  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([csv], { type: "text/csv" })
  );
  a.download = name;
  a.click();
}
