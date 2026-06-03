import { Outlet } from "react-router-dom";
import Sidebar from "../admin/Sidebar";
import Navbar from "../admin/Navbar";

function AdminLayout() {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* SIDEBAR */}
      <div className="hidden md:flex md:w-64 bg-white shadow-lg">
        <Sidebar />
      </div>

      {/* MAIN */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* NAVBAR */}
        <div className="bg-white shadow-sm border-b">
          <Navbar />
        </div>

        {/* CONTENT */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
