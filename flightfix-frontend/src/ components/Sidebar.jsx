import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  Package,
  Users,
  ChartNoAxesColumn,
  Settings,
  Plane,
} from "lucide-react";

const menu = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Maintenance", path: "/maintenance", icon: CalendarDays },
  { name: "Work Orders", path: "/work-orders", icon: ClipboardList },
  { name: "Inventory", path: "/inventory", icon: Package },
  { name: "Technicians", path: "/technicians", icon: Users },
  { name: "Reports", path: "/reports", icon: ChartNoAxesColumn },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon"><Plane size={24} /></div>
        <div>
          <h2>FlightFix</h2>
          <small>MRO MANAGEMENT</small>
        </div>
      </div>

      <p className="menu-label">WORKSPACE</p>

      <nav>
        {menu.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
          >
            <Icon size={19} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className="nav-link">
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>
        <div className="user-profile">
          <div className="avatar">AK</div>
          <div>
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </aside>
  );
}