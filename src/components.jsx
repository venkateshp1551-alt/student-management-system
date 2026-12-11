import { useStore } from "./store.jsx";
// Reusable components (Venki)
export const Navbar = ({ toggle }) => {
  const { user, setUser } = useStore();
  return (
    <header className="nav">
      <button className="burger" onClick={toggle}>☰</button>
      <b className="logo">Edu<span>Sync</span></b>
      <span className="grow" />
      <span className="who">{user.name} · {user.role}</span>
      <button className="btn ghost" onClick={() => setUser(null)}>Logout</button>
    </header>
  );
};
export const Sidebar = ({ items, cur, pick, open }) => (
  <aside className={"side" + (open ? " open" : "")}>
    {items.map(i => <button key={i} className={i === cur ? "on" : ""} onClick={() => pick(i)}>{i}</button>)}
  </aside>
);
export const Card = ({ label, value, tone }) => <div className={"stat " + (tone || "")}><small>{label}</small><strong>{value}</strong></div>;
export const Table = ({ head, rows }) => (
  <div className="scroll"><table><thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
);
export const Bar = ({ label, value, max = 100 }) => (
  <div className="bar"><span>{label}</span><div><i style={{ width: `${Math.min(100, 100 * value / max)}%` }} /></div><b>{Math.round(value)}%</b></div>
);
