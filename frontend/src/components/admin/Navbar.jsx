import { useState, useEffect } from "react";

export default function Navbar() {
  const userData = localStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;

  const [time, setTime] = useState("");

  // 🔥 REALTIME CLOCK
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      setTime(
        now.toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white h-16 shadow flex items-center justify-between px-4 md:px-8">
      {/* LEFT */}
      <div>
        <h2 className="font-semibold text-base md:text-lg text-gray-800">
          Admin Dashboard
        </h2>

        <p className="text-xs text-gray-400 hidden md:block">{time}</p>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3">
        {/* USER INFO */}
        <div className="hidden md:block text-right">
          <p className="text-sm font-medium text-gray-700">
            {user?.name || "Admin"}
          </p>

          <p className="text-xs text-gray-500 uppercase">
            {user?.role || "ADMIN"}
          </p>
        </div>

        {/* AVATAR */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white flex items-center justify-center font-bold shadow-lg ring-2 ring-white">
          {user?.name?.charAt(0)?.toUpperCase() || "A"}
        </div>
      </div>
    </div>
  );
}
