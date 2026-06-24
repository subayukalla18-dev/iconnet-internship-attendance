import MapAbsen from "../../components/attendance/MapAbsen";
import { useEffect, useState } from "react";
import { CheckCircle, Clock, XCircle } from "lucide-react";
import API from "../../services/api";

function Home() {
  const [time, setTime] = useState(new Date());

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [userLocation, setUserLocation] = useState(null);
  const [summary, setSummary] = useState(null);
  const [distance, setDistance] = useState(null);
  const [history, setHistory] = useState([]);
  const [todayData, setTodayData] = useState(null);

  const kantor = [-5.377559, 105.277265];

  // =========================
  // JAM
  // =========================
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // =========================
  // GPS
  // =========================
  useEffect(() => {
    if (user?.role !== "STUDENT") return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation([pos.coords.latitude, pos.coords.longitude]);
      },
      () => alert("GPS tidak diizinkan"),
      { enableHighAccuracy: true },
    );
  }, [user]);

  // =========================
  // FETCH DATA
  // =========================
  useEffect(() => {
    if (user?.role !== "STUDENT") return;

    const fetchData = async () => {
      try {
        const today = await API.get("/attendance/today");
        const summaryRes = await API.get("/attendance/summary");
        const historyRes = await API.get("/attendance/history");

        setTodayData(today.data);
        setSummary(summaryRes.data);
        setHistory(historyRes.data);
      } catch (err) {
        console.error("API ERROR:", err);
      }
    };

    fetchData();
  }, [user]);

  const date = time.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const currentTime = time.toLocaleTimeString("id-ID");

  const isInside = distance !== null && distance <= 999999;

  // =========================
  // CHECK IN
  // =========================
  const handleCheckIn = async () => {
    try {
      if (!userLocation) return alert("Lokasi belum tersedia");
      if (!isInside) return alert("❌ Di luar area kantor");

      await API.post("/attendance/checkin", {
        lat: userLocation[0],
        lng: userLocation[1],
      });

      alert("✅ Check In berhasil");
      window.location.reload();
    } catch (e) {
      alert(e.response?.data?.message);
    }
  };

  // =========================
  // CHECK OUT
  // =========================
  const handleCheckOut = async () => {
    try {
      await API.post("/attendance/checkout");
      alert("✅ Check Out berhasil");
      window.location.reload();
    } catch (e) {
      alert(e.response?.data?.message);
    }
  };

  // =========================
  // FORMAT HELPER
  // =========================
  const formatDate = (value) => {
    if (!value) return "-";

    const d = new Date(value);

    if (isNaN(d.getTime())) return "-";

    return d.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (value) => {
    if (!value) return "-";

    const d = new Date(value);

    if (isNaN(d.getTime())) return "-";

    return d.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto pb-24">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-teal-500 to-emerald-500 rounded-3xl p-5 md:p-8 shadow-lg text-white mb-5 md:mb-7">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold">
              👋 Hello, {user?.name || "User"}
            </h1>

            <p className="mt-2 text-sm md:text-lg text-white/90">
              {date} • {currentTime}
            </p>
          </div>

          <div className="bg-white/20 backdrop-blur-md px-4 py-3 rounded-2xl w-fit">
            <p className="text-xs uppercase tracking-wider text-white/80">
              Internship Attendance
            </p>

            <p className="text-lg md:text-xl font-bold mt-1">ICONNET</p>
          </div>
        </div>
      </div>

      {/* MAP */}
      {user?.role === "STUDENT" && userLocation && (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-5 md:mb-7">
          <div className="p-4 md:p-6 border-b">
            <h2 className="text-lg md:text-xl font-bold text-gray-800">
              Live Location
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Monitoring lokasi absensi realtime
            </p>
          </div>

          <div className="h-[260px] sm:h-[320px] md:h-[500px] w-full">
            <MapAbsen
              userLocation={userLocation}
              kantor={kantor}
              setDistance={setDistance}
            />
          </div>

          <div className="p-4 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <p className="text-sm md:text-base text-gray-600">
                Jarak ke kantor
              </p>

              <h3 className="text-xl md:text-2xl font-bold text-gray-800">
                {distance ? `${Math.round(distance)} meter` : "-"}
              </h3>
            </div>

            <div>
              {isInside ? (
                <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                  ✅ Dalam area kantor
                </div>
              ) : (
                <div className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold">
                  ❌ Di luar area kantor
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* BUTTON */}
      <div className="mb-5 md:mb-7">
        {!todayData ? (
          <button
            onClick={handleCheckIn}
            className="w-full bg-teal-600 hover:bg-teal-700 active:scale-[0.99] transition-all text-white rounded-2xl py-4 md:py-5 font-bold text-base md:text-lg shadow-lg"
          >
            CHECK IN
          </button>
        ) : !todayData.checkOut ? (
          <button
            onClick={handleCheckOut}
            className="w-full bg-orange-500 hover:bg-orange-600 active:scale-[0.99] transition-all text-white rounded-2xl py-4 md:py-5 font-bold text-base md:text-lg shadow-lg"
          >
            CHECK OUT
          </button>
        ) : (
          <button
            disabled
            className="w-full bg-gray-400 text-white rounded-2xl py-4 md:py-5 font-bold text-base md:text-lg"
          >
            DONE
          </button>
        )}
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5 md:mb-7">
        {/* HADIR */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-100 rounded-3xl p-5 md:p-6 flex items-center justify-between shadow-sm hover:shadow-md transition">
          <div>
            <p className="text-sm text-gray-600 font-medium">Present</p>

            <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mt-2">
              {summary?.hadir || 0}
            </h2>

            <p className="text-xs text-gray-500 mt-2">
              Total kehadiran internship
            </p>
          </div>

          <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-blue-200/70 flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        {/* LATE */}
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-100 rounded-3xl p-5 md:p-6 flex items-center justify-between shadow-sm hover:shadow-md transition">
          <div>
            <p className="text-sm text-gray-600 font-medium">Late</p>

            <h2 className="text-3xl md:text-4xl font-bold text-yellow-700 mt-2">
              {summary?.late || 0}
            </h2>

            <p className="text-xs text-gray-500 mt-2">Total keterlambatan</p>
          </div>

          <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-yellow-200/70 flex items-center justify-center">
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
        </div>

        {/* TIDAK HADIR */}
        <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-100 rounded-3xl p-5 md:p-6 flex items-center justify-between shadow-sm hover:shadow-md transition">
          <div>
            <p className="text-sm text-gray-600 font-medium">Absent</p>

            <h2 className="text-3xl md:text-4xl font-bold text-red-700 mt-2">
              {summary?.tidak || 0}
            </h2>

            <p className="text-xs text-gray-500 mt-2">Tidak hadir internship</p>
          </div>

          <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-red-200/70 flex items-center justify-center">
            <XCircle className="w-8 h-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* HISTORY */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 md:p-6 border-b">
          <h2 className="text-lg md:text-xl font-bold text-gray-800">
            Recent Attendance
          </h2>

          <p className="text-sm text-gray-500 mt-1">Riwayat absensi terbaru</p>
        </div>

        {/* MOBILE CARD */}
        <div className="block md:hidden p-4 space-y-3">
          {history.length > 0 ? (
            history.map((item) => (
              <div key={item.id} className="border rounded-2xl p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-xs text-gray-500">Tanggal</p>

                    <p className="font-semibold">
                      {formatDate(item.createdAt)}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      item.status === "HADIR"
                        ? "bg-green-100 text-green-700"
                        : item.status === "TELAT"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-500">Check In</p>

                    <p className="font-semibold">{formatTime(item.checkIn)}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Check Out</p>

                    <p className="font-semibold">{formatTime(item.checkOut)}</p>
                  </div>
                </div>

                <div className="mt-3 border-t pt-3">
                  <p className="text-xs text-gray-500">Aktivitas</p>

                  <p className="font-medium">{item.activity || "-"}</p>

                  <p className="text-xs text-gray-500 mt-2">Keterangan</p>

                  <p className="font-medium">{item.reason || "-"}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-gray-400 py-8">
              Belum ada riwayat absensi
            </div>
          )}
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b bg-gray-50 text-gray-500">
              <tr>
                <th className="py-4 px-6 text-left">Date</th>
                <th className="py-4 px-6 text-left">Check In</th>
                <th className="py-4 px-6 text-left">Check Out</th>
                <th className="py-4 px-6 text-left">Work Hours</th>
                <th className="py-4 px-6 text-left">Activity</th>
                <th className="py-4 px-6 text-left">Reason</th>
                <th className="py-4 px-6 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              {history.length > 0 ? (
                history.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="py-4 px-6">{formatDate(item.createdAt)}</td>

                    <td className="py-4 px-6">{formatTime(item.checkIn)}</td>

                    <td className="py-4 px-6">{formatTime(item.checkOut)}</td>

                    <td className="py-4 px-6 font-semibold text-blue-600">
                      {item.checkOut
                        ? (
                            (new Date(item.checkOut) - new Date(item.checkIn)) /
                            (1000 * 60 * 60)
                          ).toFixed(2)
                        : 0}{" "}
                      Jam
                    </td>

                    <td className="py-4 px-6 max-w-xs">
                      {item.activity || "-"}
                    </td>

                    <td className="py-4 px-6">{item.reason || "-"}</td>

                    <td className="py-4 px-6">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.status === "HADIR"
                            ? "bg-green-100 text-green-700"
                            : item.status === "TELAT"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-10 text-gray-400">
                    Belum ada riwayat absensi
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Home;
