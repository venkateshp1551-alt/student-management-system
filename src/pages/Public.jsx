import { useState } from "react";
import { useStore } from "../store.jsx";
const FEATS = [["🎓", "Student Portal", "Marks, results, courses and performance charts."], ["📋", "Smart Attendance", "Daily marking with percentage and low-attendance alerts."], ["🛠️", "Admin Control", "Manage students, faculty and courses in one place."], ["📊", "Reports", "Download attendance and result reports."]];
export function Landing({ onLogin }) {
  return (
    <div className="landing">
      <header className="nav"><b className="logo">Edu<span>Sync</span></b><span className="grow" /><button className="btn" onClick={onLogin}>Login</button></header>
      <section className="hero"><span className="hero-eyebrow">Your campus, connected</span><h1>One platform for every campus workflow</h1>
        <p>EduSync is a student management system for admins, faculty and students.</p>
        <button className="btn big" onClick={onLogin}>Get Started</button></section>
      <section className="grid">{FEATS.map(([i, t, d]) => <div className="feat" key={t}><span>{i}</span><h3>{t}</h3><p>{d}</p></div>)}</section>
      <footer>© 2026 EduSync Hackathon Team</footer>
    </div>
  );
}
export function Login({ back }) {
  const { login } = useStore();
  const [e, setE] = useState(""), [p, setP] = useState(""), [err, setErr] = useState(false);
  const go = ev => { ev.preventDefault(); setErr(!login(e, p)); };
  const fill = (a, b) => { setE(a); setP(b); };
  return (
    <div className="loginwrap"><form className="login" onSubmit={go}>
      <h2>Welcome back</h2>
      <input placeholder="Email" value={e} onChange={x => setE(x.target.value)} />
      <input placeholder="Password" type="password" value={p} onChange={x => setP(x.target.value)} />
      {err && <p className="err">Invalid email or password</p>}
      <button className="btn">Login</button>
      <div className="demo">Demo:
        <a onClick={() => fill("admin@edusync.com", "admin123")}>Admin</a>
        <a onClick={() => fill("faculty@edusync.com", "faculty123")}>Faculty</a>
        <a onClick={() => fill("student@edusync.com", "student123")}>Student</a></div>
      <a onClick={back}>← Back</a>
    </form></div>
  );
}
