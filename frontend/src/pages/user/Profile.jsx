function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  // =========================
  // JOINED DATE
  // =========================
  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "-";

  return (
    <div className="w-full max-w-6xl mx-auto pb-24">
      {/* HEADER */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800">My Profile</h2>

        <p className="text-gray-500 mt-2">
          Informasi akun internship attendance
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 md:p-8">
          <div className="grid md:grid-cols-[280px_1fr] gap-8">
            {/* LEFT */}
            <div className="border border-gray-100 rounded-3xl p-6 flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 flex items-center justify-center text-white text-5xl font-bold shadow-lg">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <h3 className="text-2xl font-bold mt-4 text-gray-800">
                {user?.name || "User"}
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                {user?.role || "STUDENT"}
              </p>

              <div className="mt-4 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-sm font-semibold">
                Active Account
              </div>
            </div>

            {/* RIGHT */}
            <div>
              <div className="border border-gray-100 rounded-3xl overflow-hidden">
                <div className="grid grid-cols-2 border-b">
                  <div className="p-4 bg-gray-50 text-gray-500">Nama</div>

                  <div className="p-4 font-semibold">{user?.name || "-"}</div>
                </div>

                <div className="grid grid-cols-2 border-b">
                  <div className="p-4 bg-gray-50 text-gray-500">Email</div>

                  <div className="p-4 font-semibold break-all">
                    {user?.email || "-"}
                  </div>
                </div>

                <div className="grid grid-cols-2 border-b">
                  <div className="p-4 bg-gray-50 text-gray-500">NPM</div>

                  <div className="p-4 font-semibold">{user?.npm || "-"}</div>
                </div>

                <div className="grid grid-cols-2 border-b">
                  <div className="p-4 bg-gray-50 text-gray-500">
                    Universitas
                  </div>

                  <div className="p-4 font-semibold">
                    {user?.university || "-"}
                  </div>
                </div>

                <div className="grid grid-cols-2 border-b">
                  <div className="p-4 bg-gray-50 text-gray-500">Role</div>

                  <div className="p-4">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                      {user?.role || "STUDENT"}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2">
                  <div className="p-4 bg-gray-50 text-gray-500">
                    Bergabung Sejak
                  </div>

                  <div className="p-4 font-semibold">{joinedDate}</div>
                </div>
              </div>

              {/* INFO */}
              <div className="mt-5 bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-3xl p-5">
                <p className="text-xs uppercase tracking-wide text-teal-600 mb-2 font-semibold">
                  Internship Attendance Account
                </p>

                <p className="text-sm text-gray-700 leading-relaxed">
                  Akun ini digunakan untuk melakukan absensi internship,
                  monitoring kehadiran, melihat riwayat attendance, serta
                  mengelola aktivitas internship melalui sistem attendance
                  ICONNET.
                </p>
              </div>

              {/* LOGOUT */}
              <button
                onClick={logout}
                className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-2xl font-semibold transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
