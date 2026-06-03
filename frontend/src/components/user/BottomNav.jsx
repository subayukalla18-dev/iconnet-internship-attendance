import { Link, useLocation } from "react-router-dom";
import { Home, ClipboardList, User } from "lucide-react";

export default function BottomNav() {
  const location = useLocation();

  const menus = [
    {
      path: "/app/home",
      icon: <Home size={22} />,
      label: "Home",
    },
    {
      path: "/app/absence",
      icon: <ClipboardList size={22} />,
      label: "Absence",
    },
    {
      path: "/app/profile",
      icon: <User size={22} />,
      label: "Profile",
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-3 pb-3 md:hidden">
      {/* FLOATING NAV */}
      <div className="max-w-md mx-auto">
        <div className="bg-white/90 backdrop-blur-xl border border-white/30 shadow-2xl rounded-3xl overflow-hidden">
          <div className="flex items-center justify-around px-2 py-2">
            {menus.map((menu) => {
              const active = location.pathname === menu.path;

              return (
                <Link
                  key={menu.path}
                  to={menu.path}
                  className={`relative flex flex-col items-center justify-center gap-1 min-w-[90px] py-2.5 rounded-2xl transition-all duration-300 active:scale-95 ${
                    active
                      ? "text-teal-600"
                      : "text-gray-400 hover:text-teal-500"
                  }`}
                >
                  {/* ACTIVE BG */}
                  {active && (
                    <div className="absolute inset-0 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl border border-teal-100" />
                  )}

                  {/* CONTENT */}
                  <div className="relative z-10 flex flex-col items-center gap-1">
                    {/* ICON */}
                    <div
                      className={`transition-all duration-300 ${
                        active ? "scale-110 -translate-y-0.5" : ""
                      }`}
                    >
                      {menu.icon}
                    </div>

                    {/* LABEL */}
                    <span
                      className={`text-[11px] font-medium tracking-wide transition-all duration-300 ${
                        active ? "font-semibold" : ""
                      }`}
                    >
                      {menu.label}
                    </span>

                    {/* ACTIVE DOT */}
                    <div
                      className={`transition-all duration-300 rounded-full ${
                        active
                          ? "w-5 h-1 bg-teal-500"
                          : "w-1 h-1 bg-transparent"
                      }`}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
