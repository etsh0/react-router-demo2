import { NavLink, Outlet } from "react-router-dom";
export default function DashboardLayout() {
  const links = [
    { title: "Overview", path: "/dashboard" },
    { title: "Profile", path: "/dashboard/profile" },
    { title: "Settings", path: "/dashboard/settings" },
    { title: "Orders", path: "/dashboard/orders" },
  ];
  return (
    <div className="px-4 pt-10 flex gap-10">
      {/* SideBar */}
      <div className="bg-blue-400 w-75 p-3">
        <h3 className="text-xl text-amber-300">Dashboard</h3>
        <ul className="flex flex-col gap-4 mt-2">
          {links.map((link, idx) => (
            <li key={idx}>
              <NavLink
                end
                className={({ isActive }) => (isActive ? "bg-amber-900" : "")}
                to={link.path}
              >
                {link.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
      {/* Content */}
      <div className="">
        <Outlet />
      </div>
    </div>
  );
}
