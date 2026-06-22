import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import BottomNav from "../user/BottomNav";

function UserLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const menus = [
    {
      name: "Home",
      path: "/app/home",
    },
    {
      name: "Absence",
      path: "/app/absence",
    },
    {
      name: "Profile",
      path: "/app/profile",
    },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 flex flex-col overflow-x-hidden">
      {/* DESKTOP NAVBAR */}
      <div className="hidden md:block bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* LOGO */}
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-xl text-emerald-600">ICONNET</h1>

              <span className="text-sm text-gray-400">
                Internship Attendance
              </span>
            </div>

            {/* MENU */}
            <div className="flex items-center gap-8">
              {menus.map((menu) => (
                <Link
                  key={menu.path}
                  to={menu.path}
                  className={`font-medium px-3 py-2 rounded-xl transition ${
                    location.pathname === menu.path
                      ? "bg-emerald-50 text-emerald-600"
                      : "text-gray-500 hover:text-emerald-600"
                  }`}
                >
                  {menu.name}
                </Link>
              ))}
            </div>

            {/* USER INFO */}
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white flex items-center justify-center font-bold shadow-md">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-700">
                  {user?.name || "Student"}
                </p>

                <p className="text-xs text-gray-400">
                  {user?.role || "STUDENT"}
                </p>
              </div>

              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="flex-1 w-full pb-28 md:pb-10">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 md:py-6">
          <div className="animate-fadeIn">
            <Outlet />
          </div>
        </div>
      </main>

      {/* MOBILE SAFE AREA */}
      <div className="h-3 md:hidden" />

      {/* MOBILE NAV */}
      <BottomNav />
    </div>
  );
}

export default UserLayout;
