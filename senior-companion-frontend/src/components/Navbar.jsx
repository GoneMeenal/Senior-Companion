import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaCalendarAlt,
  FaRobot,
  FaUsers,
  FaUser,
} from "react-icons/fa";

const navItems = [
  { to: "/home", label: "Home", icon: FaHome },
  { to: "/appointment", label: "Appointment", icon: FaCalendarAlt },
  { to: "/ai", label: "AI", icon: FaRobot },
  { to: "/family", label: "Family", icon: FaUsers },
  { to: "/profile", label: "Profile", icon: FaUser },
];

const Navbar = () => {
  return (
    <nav className="fixed bottom-0 left-0 w-full h-[72px] bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.08)] rounded-t-2xl flex items-center justify-around px-2 z-50">
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors duration-200 ${
              isActive ? "text-blue-500" : "text-gray-400"
            }`
          }
        >
          <Icon className="text-xl" />
          <span className="text-[11px] sm:text-xs font-medium">
            {label}
          </span>
        </NavLink>
      ))}
    </nav>
  );
};

export default Navbar;