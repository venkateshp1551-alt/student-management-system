import { useState } from "react";
import { useStore, studentsOf } from "../store.jsx";
import { Card, Table } from "../components.jsx";
// Admin dashboard, student/faculty/course management (Raghu)
function Manage({ role }) {
  const { db, upd, uid } = useStore();
  const [f, setF] = useState({ name: "", email: "" });
  const list = db.users.filter(u => u.role === role);
  const add = e => { e.preventDefault(); if (!f.name || !f.email) return;
    upd("users", u => [...u, { id: uid(), role, ...f, password: role + "123" }]); setF({ name: "", email: "" }); };
  return (<>
    <form className="row" onSubmit={add}>
      <input placeholder="Name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
      <input placeholder="Email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
      <button className="btn">Add {role}</button></form>
    <Table head={["Name", "Email", ""]} rows={list.map(u => [u.name, u.email,
      <button className="btn danger" onClick={() => upd("users", x => x.filter(y => y.id !== u.id))}>Delete</button>])} />
    <p className="muted">New accounts get the password "{role}123".</p></>);
}
function Courses() {
  const { db, upd, uid } = useStore();
  const [f, setF] = useState({ code: "", name: "", facultyId: "" });
  const fac = db.users.filter(u => u.role === "faculty");
  const add = e => { e.preventDefault(); if (!f.code || !f.name) return;
    upd("courses", c => [...c, { id: uid(), ...f, facultyId: f.facultyId || fac[0]?.id }]); setF({ code: "", name: "", facultyId: "" }); };
  return (<>
    <form className="row" onSubmit={add}>
      <input placeholder="Code" value={f.code} onChange={e => setF({ ...f, code: e.target.value })} />
      <input placeholder="Course name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
      <select value={f.facultyId} onChange={e => setF({ ...f, facultyId: e.target.value })}>
        {fac.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
      <button className="btn">Add course</button></form>
    <Table head={["Code", "Course", "Faculty", ""]} rows={db.courses.map(c => [c.code, c.name,
      db.users.find(u => u.id === c.facultyId)?.name || "-",
      <button className="btn danger" onClick={() => upd("courses", x => x.filter(y => y.id !== c.id))}>Delete</button>])} /></>);
}
export function Admin({ tab }) {
  const { db } = useStore();
  if (tab === "Students") return <Manage role="student" />;
  if (tab === "Faculty") return <Manage role="faculty" />;
  if (tab === "Courses") return <Courses />;
  return <div className="stats"><Card label="Students" value={studentsOf(db).length} />
    <Card label="Faculty" value={db.users.filter(u => u.role === "faculty").length} />
    <Card label="Courses" value={db.courses.length} /></div>;
}
