import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, ClipboardList, LogOut, X } from "lucide-react";

function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation();
  const navigate = useNavigate();

  const userData = localStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;

  const menu = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: Users,
    },
    {
      name: "Attendance",
      path: "/admin/attendance",
      icon: ClipboardList,
    },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <>
      {/* MOBILE OVERLAY */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`
          fixed lg:static top-0 left-0 z-50
          w-72 h-screen bg-white border-r
          flex flex-col
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* HEADER */}
        <div className="p-6 border-b flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-teal-600 tracking-wide">
              ICONNET
            </h1>

            <p className="text-xs text-gray-400 mt-1">Internship Attendance</p>
          </div>

          {/* CLOSE MOBILE */}
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-gray-500 hover:text-gray-700"
          >
            <X size={22} />
          </button>
        </div>

        {/* MENU */}
        <div className="flex-1 p-4 overflow-y-auto">
          <p className="text-xs text-gray-400 mb-3 uppercase tracking-wider">
            Menu
          </p>

          <div className="space-y-2">
            {menu.map((item) => {
              const Icon = item.icon;

              const active = location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`
                    flex items-center gap-3
                    p-3 rounded-2xl
                    transition-all duration-200
                    ${
                      active
                        ? "bg-teal-500 text-white shadow-lg"
                        : "text-gray-600 hover:bg-gray-100"
                    }
                  `}
                >
                  <Icon size={20} />

                  <span className="text-sm font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* FOOTER */}
        <div className="p-4 border-t bg-gray-50">
          {/* USER */}
          <div className="flex items-center gap-3 mb-4">
            {/* AVATAR */}
            <div className="w-11 h-11 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white flex items-center justify-center font-bold shadow">
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>

            {/* INFO */}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-700 truncate">
                {user?.name || "Admin"}
              </p>

              <p className="text-xs text-gray-500 uppercase">
                {user?.role || "ADMIN"}
              </p>
            </div>
          </div>

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl transition active:scale-95 shadow-sm"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
