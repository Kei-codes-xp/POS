import { FaHome, FaUser, FaCog } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function Nav() {
  const user = {
    name: "John Doe",
    role: "Admin",
  };

  return (
    <nav className="flex flex-col h-screen w-1/8 bg-white border-r border-gray-200 shadow-sm font-poppins">
      {/* <div className="flex items-center justify-center gap-3 px-4 py-6 border-b border-gray-200">
        <div className="w-12 h-12 bg-gradient-to-br from-[oklch(40.3%_0.066_243.157)] to-[oklch(29.3%_0.066_243.157)] rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">P</span>
        </div>
        <span className="font-bold text-lg text-[oklch(40.3%_0.066_243.157)]">MY POS</span>
      </div> */}

      <div className="flex-1 flex flex-col gap-2 p-4 mt-6">
        <NavLink
          to="/menu"
          className={({ isActive }) =>
            isActive
              ? "flex items-center gap-4 px-4 py-3 text-white bg-[oklch(29.3%_0.066_243.157)] rounded-lg font-medium transition-all duration-200 shadow-md"
              : "flex items-center gap-4 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-all duration-200"
          }
        >
          <FaHome size={20} /> Menu
        </NavLink>

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive
              ? "flex items-center gap-4 px-4 py-3 text-white bg-[oklch(29.3%_0.066_243.157)] rounded-lg font-medium transition-all duration-200 shadow-md"
              : "flex items-center gap-4 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-all duration-200"
          }
        >
          <FaUser size={20} /> Dashboard
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive
              ? "flex items-center gap-4 px-4 py-3 text-white bg-[oklch(29.3%_0.066_243.157)] rounded-lg font-medium transition-all duration-200 shadow-md"
              : "flex items-center gap-4 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-all duration-200"
          }
        >
          <FaCog size={20} /> Settings
        </NavLink>
      </div>

      {/* User Profile Section */}
      <div className="border-t border-gray-200 p-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-[oklch(40.3%_0.066_243.157)] rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-semibold text-sm">JD</span>
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-gray-900 text-sm">{user.name}</span>
          <span className="text-gray-500 text-xs">{user.role}</span>
        </div>
      </div>
    </nav>
  );
}
