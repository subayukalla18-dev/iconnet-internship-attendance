import { useState } from "react";
import API from "../../services/api";

function Report() {
  const [month, setMonth] = useState(3);
  const [year, setYear] = useState(2026);

  const [data, setData] = useState(null);

  const getReport = async () => {
    try {
      const res = await API.get(
        `/attendance/report?month=${month}&year=${year}`,
      );

      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto pb-24">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-teal-500 to-emerald-500 rounded-3xl p-5 md:p-8 shadow-lg text-white mb-5 md:mb-7">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-4xl font-bold">Monthly Report</h2>

            <p className="text-sm md:text-base text-white/90 mt-2">
              Monitoring attendance bulanan internship
            </p>
          </div>

          <div className="bg-white/20 backdrop-blur-md px-4 py-3 rounded-2xl w-fit">
            <p className="text-xs uppercase tracking-wide text-white/80">
              Attendance Report
            </p>

            <p className="text-lg md:text-xl font-bold mt-1">ICONNET</p>
          </div>
        </div>
      </div>

      {/* FILTER */}
      <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-5 md:p-6 mb-5 md:mb-7">
        <div className="flex flex-col xl:flex-row gap-4">
          {/* MONTH */}
          <div className="flex-1">
            <label className="text-sm font-medium text-gray-600 block mb-2">
              Month
            </label>

            <input
              type="number"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="border border-gray-200 p-3 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Month"
            />
          </div>

          {/* YEAR */}
          <div className="flex-1">
            <label className="text-sm font-medium text-gray-600 block mb-2">
              Year
            </label>

            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="border border-gray-200 p-3 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Year"
            />
          </div>

          {/* BUTTON */}
          <div className="xl:w-auto flex items-end">
            <button
              onClick={getReport}
              className="bg-teal-600 hover:bg-teal-700 active:scale-[0.99] transition-all text-white px-6 py-3 rounded-2xl w-full xl:w-auto font-semibold shadow-sm"
            >
              GET REPORT
            </button>
          </div>
        </div>
      </div>

      {/* RESULT */}
      {data ? (
        <div className="space-y-5">
          {/* SUMMARY */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* PRESENT */}
            <div className="bg-green-50 border border-green-100 rounded-3xl p-5 md:p-6 shadow-sm">
              <p className="text-sm text-gray-500">Present</p>

              <h3 className="text-4xl md:text-5xl font-bold text-green-700 mt-3">
                {data.present}
              </h3>
            </div>

            {/* LATE */}
            <div className="bg-yellow-50 border border-yellow-100 rounded-3xl p-5 md:p-6 shadow-sm">
              <p className="text-sm text-gray-500">Late</p>

              <h3 className="text-4xl md:text-5xl font-bold text-yellow-600 mt-3">
                {data.late}
              </h3>
            </div>

            {/* ABSENT */}
            <div className="bg-red-50 border border-red-100 rounded-3xl p-5 md:p-6 shadow-sm">
              <p className="text-sm text-gray-500">Absent</p>

              <h3 className="text-4xl md:text-5xl font-bold text-red-600 mt-3">
                {data.absent}
              </h3>
            </div>
          </div>

          {/* EXTRA CARD */}
          <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-5 md:p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-3">
              Attendance Summary
            </h3>

            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              Laporan attendance bulan {month}/{year} menunjukkan total
              kehadiran internship berdasarkan data realtime dari sistem
              attendance ICONNET.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📊</span>
          </div>

          <h3 className="font-bold text-gray-700">Belum ada report</h3>

          <p className="text-sm text-gray-400 mt-2">
            Pilih bulan dan tahun untuk melihat report attendance
          </p>
        </div>
      )}
    </div>
  );
}

export default Report;
