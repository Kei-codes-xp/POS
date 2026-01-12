import { FaHome, FaUser, FaCog } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="flex flex-col p-4 rounded-md h-70 w-64 font-poppins">
      <Link
        to="/menu"
        className="flex items-center mt-20 gap-4 text-gray-600 text-lg rounded-l-md hover:bg-[oklch(29.3%_0.066_243.157)] hover:text-white py-3 px-4"
      >
        <FaHome size={20} /> Menu
      </Link>

      <Link
        to="/dashboard"
        className="flex items-center gap-4 text-gray-600 text-lg rounded-l-md hover:bg-[oklch(29.3%_0.066_243.157)] hover:text-white py-3 px-4 mt-5"
      >
        <FaUser size={20} /> Dashboard
      </Link>

      <Link
        to="/settings"
        className="flex items-center gap-4 text-gray-600 text-lg rounded-l-md hover:bg-[oklch(29.3%_0.066_243.157)] hover:text-white py-3 px-4 mt-5"
      >
        <FaCog size={20} /> Settings
      </Link>
    </nav>
  );
}
