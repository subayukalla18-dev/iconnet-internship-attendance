import { useEffect, useState } from "react";
import API from "../../services/api";

function Absence() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/attendance/history")
      .then((res) => setData(res.data))
      .catch(() => {});
  }, []);

  // =========================
  // STATUS STYLE
  // =========================
  const getStatusStyle = (status) => {
    if (status === "PRESENT") {
      return "bg-green-100 text-green-700";
    }

    if (status === "LATE") {
      return "bg-yellow-100 text-yellow-700";
    }

    if (status === "ABSENT") {
      return "bg-red-100 text-red-700";
    }

    return "bg-gray-100 text-gray-600";
  };

  // =========================
  // FORMAT DATE
  // =========================
  const formatDate = (date) => {
    if (!date) return "-";

    const d = new Date(date);

    if (isNaN(d.getTime())) return "-";

    return d.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // =========================
  // FORMAT TIME
  // =========================
  const formatTime = (time) => {
    if (!time) return "-";

    const t = new Date(time);

    if (isNaN(t.getTime())) return "-";

    return t.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="w-full max-w-6xl mx-auto pb-24">
      {/* HEADER */}
      <div className="mb-5 md:mb-7">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Absence History
        </h2>

        <p className="text-sm md:text-base text-gray-500 mt-2">
          Riwayat kehadiran internship
        </p>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-3 gap-3 md:gap-4 mb-5 md:mb-7">
        {/* PRESENT */}
        <div className="bg-green-50 border border-green-100 rounded-2xl p-4 md:p-5">
          <p className="text-xs md:text-sm text-gray-500">Present</p>

          <h3 className="text-2xl md:text-3xl font-bold text-green-700 mt-2">
            {data.filter((i) => i.status === "PRESENT").length}
          </h3>
        </div>

        {/* LATE */}
        <div className="bg-yellow-50 border border-yellow-100 rounded-2xl p-4 md:p-5">
          <p className="text-xs md:text-sm text-gray-500">Late</p>

          <h3 className="text-2xl md:text-3xl font-bold text-yellow-700 mt-2">
            {data.filter((i) => i.status === "LATE").length}
          </h3>
        </div>

        {/* ABSENT */}
        <div className="bg-red-50 border border-red-100 rounded-2xl p-4 md:p-5">
          <p className="text-xs md:text-sm text-gray-500">Absent</p>

          <h3 className="text-2xl md:text-3xl font-bold text-red-700 mt-2">
            {data.filter((i) => i.status === "ABSENT").length}
          </h3>
        </div>
      </div>

      {/* MOBILE CARD */}
      <div className="block md:hidden space-y-4">
        {data.length > 0 ? (
          data.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4"
            >
              {/* TOP */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs text-gray-500">Date</p>

                  <p className="font-bold text-gray-800 mt-1">
                    {formatDate(item.date)}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(
                    item.status,
                  )}`}
                >
                  {item.status}
                </span>
              </div>

              {/* TIME */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-2xl p-3">
                  <p className="text-xs text-gray-500 mb-1">Check In</p>

                  <p className="font-semibold text-gray-700">
                    {formatTime(item.checkIn)}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-3">
                  <p className="text-xs text-gray-500 mb-1">Check Out</p>

                  <p className="font-semibold text-gray-700">
                    {formatTime(item.checkOut)}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📋</span>
            </div>

            <h3 className="font-bold text-gray-700">Belum ada data</h3>

            <p className="text-sm text-gray-400 mt-2">
              Riwayat absensi akan muncul di sini
            </p>
          </div>
        )}
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            {/* HEADER */}
            <thead className="bg-gray-50 border-b text-gray-600">
              <tr>
                <th className="py-4 px-6 font-semibold">Date</th>

                <th className="py-4 px-6 font-semibold">Check In</th>

                <th className="py-4 px-6 font-semibold">Check Out</th>

                <th className="py-4 px-6 font-semibold">Status</th>
              </tr>
            </thead>

            {/* BODY */}
            <tbody>
              {data.length > 0 ? (
                data.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    {/* DATE */}
                    <td className="py-4 px-6 whitespace-nowrap text-gray-700">
                      {formatDate(item.date)}
                    </td>

                    {/* CHECK IN */}
                    <td className="py-4 px-6 whitespace-nowrap text-gray-700">
                      {formatTime(item.checkIn)}
                    </td>

                    {/* CHECK OUT */}
                    <td className="py-4 px-6 whitespace-nowrap text-gray-700">
                      {formatTime(item.checkOut)}
                    </td>

                    {/* STATUS */}
                    <td className="py-4 px-6">
                      <span
                        className={`font-semibold text-xs px-3 py-1 rounded-full inline-block ${getStatusStyle(
                          item.status,
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="py-14 text-center text-gray-400">
                    Belum ada data absensi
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

export default Absence;
