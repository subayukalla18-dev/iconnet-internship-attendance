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
    <div className="w-full max-w-5xl mx-auto pb-24">
      {/* HEADER */}
      <div className="mb-5 md:mb-7">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          My Profile
        </h2>

        <p className="text-sm md:text-base text-gray-500 mt-2">
          Informasi akun internship attendance
        </p>
      </div>

      {/* PROFILE CARD */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {/* TOP */}
        <div className="bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500 px-5 md:px-8 py-8 md:py-10 text-white relative overflow-hidden">
          {/* BLUR EFFECT */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            {/* LEFT */}
            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5 text-center sm:text-left">
              {/* AVATAR */}
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-white/20 backdrop-blur-md border-4 border-white/30 flex items-center justify-center text-4xl md:text-5xl font-bold shadow-lg">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              {/* USER INFO */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold">
                  {user?.name || "User"}
                </h3>

                <p className="text-sm md:text-base opacity-90 mt-2 break-all">
                  {user?.email || "-"}
                </p>

                {/* ROLE */}
                <div className="mt-4 inline-flex items-center bg-white/20 px-4 py-2 rounded-full text-xs md:text-sm font-semibold backdrop-blur-md">
                  {user?.role || "STUDENT"}
                </div>
              </div>
            </div>

            {/* RIGHT INFO */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 min-w-[120px]">
                <p className="text-xs text-white/80 uppercase tracking-wide">
                  Status
                </p>

                <h4 className="text-lg md:text-xl font-bold mt-2">Active</h4>
              </div>

              <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 min-w-[120px]">
                <p className="text-xs text-white/80 uppercase tracking-wide">
                  Joined
                </p>

                <h4 className="text-sm md:text-base font-bold mt-2">
                  {joinedDate}
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="p-5 md:p-8">
          {/* STATS */}
          <div className="grid grid-cols-3 gap-3 md:gap-4 mb-6">
            {/* PRESENT */}
            <div className="bg-green-50 border border-green-100 rounded-2xl p-4 text-center">
              <p className="text-xs md:text-sm text-gray-500">Present</p>

              <h3 className="text-2xl md:text-3xl font-bold text-green-700 mt-2">
                0
              </h3>
            </div>

            {/* LATE */}
            <div className="bg-yellow-50 border border-yellow-100 rounded-2xl p-4 text-center">
              <p className="text-xs md:text-sm text-gray-500">Late</p>

              <h3 className="text-2xl md:text-3xl font-bold text-yellow-700 mt-2">
                0
              </h3>
            </div>

            {/* ABSENT */}
            <div className="bg-red-50 border border-red-100 rounded-2xl p-4 text-center">
              <p className="text-xs md:text-sm text-gray-500">Absent</p>

              <h3 className="text-2xl md:text-3xl font-bold text-red-700 mt-2">
                0
              </h3>
            </div>
          </div>

          {/* INFO GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* UNIVERSITY */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
              <p className="text-xs uppercase tracking-wide text-gray-500 mb-2">
                University
              </p>

              <p className="text-sm md:text-base font-semibold text-gray-800 break-words">
                {user?.university || "-"}
              </p>
            </div>

            {/* NPM */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
              <p className="text-xs uppercase tracking-wide text-gray-500 mb-2">
                NPM
              </p>

              <p className="text-sm md:text-base font-semibold text-gray-800 break-words">
                {user?.npm || "-"}
              </p>
            </div>
          </div>

          {/* ACCOUNT INFO */}
          <div className="mt-5 bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-3xl p-5">
            <p className="text-xs uppercase tracking-wide text-teal-600 mb-2 font-semibold">
              Internship Attendance Account
            </p>

            <p className="text-sm md:text-base text-gray-700 leading-relaxed">
              Akun ini digunakan untuk melakukan absensi internship, monitoring
              kehadiran, dan melihat riwayat attendance secara realtime melalui
              sistem attendance ICONNET.
            </p>
          </div>

          {/* LOGOUT */}
          <button
            onClick={logout}
            className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-3.5 md:py-4 rounded-2xl text-sm md:text-base font-semibold transition-all active:scale-[0.99] shadow-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
