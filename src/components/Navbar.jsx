import { NavLink } from "react-router-dom";

export default function Navbar() {
  const cls = ({ isActive }) =>
    `px-4 py-2 rounded transition ${
      isActive ? "bg-white text-indigo-600 font-semibold"
               : "text-white hover:bg-indigo-500"
    }`;

  return (
    <nav className="bg-indigo-600 p-4 flex gap-4">
      <NavLink to="/" className={cls}>Courses</NavLink>
      <NavLink to="/enrolled" className={cls}>Enrolled</NavLink>
    </nav>
  );
}
