import { FaHome, FaUser, FaCog } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="flex flex-col p-4 rounded-md h-70 w-1/8 font-poppins">
          <div className="flex items-center gap-5">
            <img
              src="/img/logo.png" 
              alt="Logo"
              className="w-20 h-20 object-contain"
            />
            <span className="font-bold text-xl text-[oklch(40.3%_0.066_243.157)]">MY POS</span>
          </div>
      <NavLink
        to="/menu"
        className={({ isActive }) =>
          isActive
            ? "flex items-center mt-10 gap-4 text-white text-lg rounded-l-md py-3 px-4 bg-[oklch(29.3%_0.066_243.157)] font-medium"
            : "flex items-center mt-10 gap-4 text-gray-600 text-lg rounded-l-md py-3 px-4 font-medium"
        }
      >
        <FaHome size={20} /> Menu
      </NavLink>

      <NavLink
        to="/dashboard"
          className={({ isActive }) =>
          isActive
            ? "flex items-center gap-4 text-white text-lg rounded-l-md py-3 px-4 bg-[oklch(29.3%_0.066_243.157)]"
            : "flex items-center gap-4 text-gray-600 text-lg rounded-l-md py-3 px-4"
        }
      >
        <FaUser size={20} /> Dashboard
      </NavLink>

      <NavLink
        to="/settings"
          className={({ isActive }) =>
          isActive
            ? "flex items-center gap-4 text-white text-lg rounded-l-md py-3 px-4 bg-[oklch(29.3%_0.066_243.157)]"
            : "flex items-center gap-4 text-gray-600 text-lg rounded-l-md py-3 px-4"
        }
      >
        <FaCog size={20} /> Settings
      </NavLink>
    </nav>
  );
}
