
import { useState, useEffect } from "react";
import { supabase } from "../supabase.js";
import { useStore, studentsOf, downloadCSV } from "../store.jsx";
import { Card, Table } from "../components.jsx";

export function Faculty({ tab }) {
  const { db, upd, pct } = useStore();

  const [cid, setCid] = useState(db.courses[0]?.id);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [absent, setAbsent] = useState({});
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sts = studentsOf(db);

  useEffect(() => {
    if (tab !== "Attendance" || !cid || !supabase) return;

    async function loadAttendance() {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("attendance_records")
        .select("*")
        .eq("course_id", cid)
        .eq("attendance_date", date);

      if (error) {
        setError(error.message);
      } else {
        const markedAbsent = {};
        data.forEach((r) => {
          markedAbsent[r.student_id] = !r.present;
        });
        setAbsent(markedAbsent);
      }

      setLoading(false);
    }

    loadAttendance();
  }, [tab, cid, date]);

  const rows = sts.map((s) => [
    s.name,
    pct(s.id, cid) + "%",
    pct(s.id, cid) < 75 ? "⚠ Low" : "OK",
    s.id
  ]);

  const picker = (
    <select value={cid} onChange={(e) => setCid(e.target.value)}>
      {db.courses.map((c) => (
        <option key={c.id} value={c.id}>
          {c.code} – {c.name}
        </option>
      ))}
    </select>
  );

  const save = async () => {
    if (!supabase) {
      setError("Supabase is not configured.");
      return;
    }

    setLoading(true);
    setError("");

    const records = sts.map((s) => ({
      student_id: s.id,
      course_id: cid,
      attendance_date: date,
      present: !absent[s.id]
    }));

    const { error } = await supabase
      .from("attendance_records")
      .upsert(records, {
        onConflict: "student_id,course_id,attendance_date"
      });

    if (error) {
      setError(error.message);
    } else {
      upd("attendance", (a) => [
        ...a.filter((x) => !(x.date === date && x.courseId === cid)),
        ...sts.map((s) => ({
          date,
          courseId: cid,
          studentId: s.id,
          present: !absent[s.id]
        }))
      ]);

      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }

    setLoading(false);
  };

  if (tab === "Attendance") {
    return (
      <>
        <div className="row">
          {picker}
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        {loading && <p>Loading attendance...</p>}
        {error && <p className="alert">{error}</p>}

        <Table
          head={["Student", "Present"]}
          rows={sts.map((s) => [
            s.name,
            <input
              type="checkbox"
              checked={!absent[s.id]}
              onChange={(e) =>
                setAbsent({
                  ...absent,
                  [s.id]: !e.target.checked
                })
              }
            />
          ])}
        />

        <button className="btn" onClick={save} disabled={loading}>
          {loading ? "Saving..." : "Save attendance"}
        </button>

        {saved && <span className="ok"> Saved ✓</span>}
      </>
    );
  }

  if (tab === "Percentages & Alerts") {
    return (
      <>
        {picker}

        {rows
          .filter((r) => r[2] !== "OK")
          .map((r) => (
            <div className="alert" key={r[3]}>
              ⚠ {r[0]} has low attendance ({r[1]})
            </div>
          ))}

        <Table
          head={["Student", "Attendance", "Status"]}
          rows={rows.map((r) => r.slice(0, 3))}
        />
      </>
    );
  }

  return (
    <>
      <div className="stats">
        <Card label="Courses" value={db.courses.length} />
        <Card label="Students" value={sts.length} />
        <Card
          tone="warn"
          label="Low attendance"
          value={rows.filter((r) => r[2] !== "OK").length}
        />
      </div>

      {picker}
      <br />
      <br />

      <button
        className="btn"
        onClick={() =>
          downloadCSV(
            "attendance-report.csv",
            [
              ["Student", "Attendance %"],
              ...rows.map((r) => [r[0], r[1]])
            ]
          )
        }
      >
        Download attendance report (CSV)
      </button>
    </>
  );
}
