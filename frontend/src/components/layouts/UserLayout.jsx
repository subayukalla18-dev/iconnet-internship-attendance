import { Outlet } from "react-router-dom";
import BottomNav from "../user/BottomNav";

function UserLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 flex flex-col overflow-x-hidden">
      {/* MAIN CONTENT */}
      <main className="flex-1 w-full pb-28 md:pb-10">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 md:py-6">
          {/* CONTENT WRAPPER */}
          <div className="animate-fadeIn">
            <Outlet />
          </div>
        </div>
      </main>

      {/* MOBILE SAFE AREA */}
      <div className="h-3 md:hidden" />

      {/* BOTTOM NAV */}
      <BottomNav />
    </div>
  );
}

export default UserLayout;
