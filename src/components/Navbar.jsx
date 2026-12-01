import { NavLink } from "react-router-dom";
import { links } from "../../data";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between shadow-md w-full px-3 py-5">
      <h2>Router Demo</h2>
      <ul className="flex items-center gap-5">
        {links.map((link, idx) => (
          <li key={idx}>
            <NavLink
              className={({ isActive }) => (isActive ? "bg-red-500" : "")}
              to={link.path}
            >
              {link.title}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        <button>Login</button>
        <button>Register</button>
      </div>
    </header>
  );
}
