import { useState } from "react";
import { useStore } from "./store.jsx";
import { Landing, Login } from "./pages/Public.jsx";
import { Admin } from "./pages/Admin.jsx";
import { Faculty } from "./pages/Faculty.jsx";
import { Student } from "./pages/Student.jsx";
import { Navbar, Sidebar } from "./components.jsx";

const MENUS = {
  admin: ["Overview", "Students", "Faculty", "Courses"],
  faculty: ["Attendance", "Percentages & Alerts", "Reports"],
  student: ["Dashboard", "Profile & Courses", "Marks & Results", "Performance", "Reports"],
};
export default function App() {
  const { user } = useStore();
  const [view, setView] = useState("landing");
  const [tab, setTab] = useState(null);
  const [open, setOpen] = useState(false);
  if (!user) return view === "login" ? <Login back={() => setView("landing")} /> : <Landing onLogin={() => setView("login")} />;
  const menu = MENUS[user.role], cur = tab && menu.includes(tab) ? tab : menu[0];
  const Page = { admin: Admin, faculty: Faculty, student: Student }[user.role];
  return (
    <div className="app">
      <Navbar toggle={() => setOpen(!open)} />
      <div className="body">
        <Sidebar items={menu} cur={cur} open={open} pick={t => { setTab(t); setOpen(false); }} />
        <main><h2>{cur}</h2><Page tab={cur} /></main>
      </div>
    </div>
  );
}
