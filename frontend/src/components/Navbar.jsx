import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="h-13 px-5 flex items-center justify-between bg-white border-b border-gray-100">
      <span className="text-[15px] font-medium text-gray-900">
        Task Manager
      </span>

      <div className="flex items-center gap-3">
        {/* Username → Profile */}
        <button
          onClick={() => navigate("/profile")}
          className="px-3 py-1 rounded-md text-sm text-gray-700 hover:bg-gray-100 transition"
        >
          {user?.name}
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="px-3 py-1 rounded-md text-sm text-red-500 hover:bg-red-50 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;