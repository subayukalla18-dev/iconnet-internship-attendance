import { useEffect, useState } from "react";
import API from "../../services/api";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function Attendance() {
  const [data, setData] = useState([]);
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [dateFilter, setDateFilter] = useState(
    new Date().toISOString().slice(0, 10),
  );
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const perPage = 8;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get(`/attendance/by-date?date=${dateFilter}`);
        setData(res.data);
      } catch (err) {
        console.log("ERROR:", err);
      }
    };

    fetchData();
  }, [dateFilter]);

  const sortedData = [...data].sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
  );

  const filterByStatus =
    statusFilter === "ALL"
      ? sortedData
      : sortedData.filter((item) => item.status === statusFilter);

  const filteredData = filterByStatus.filter((item) =>
    item.user?.name?.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    setPage(1);
  }, [search, statusFilter, dateFilter]);

  const totalPage = Math.ceil(filteredData.length / perPage);

  const paginatedData = filteredData.slice(
    (page - 1) * perPage,
    page * perPage,
  );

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

  const formatTime = (date) => {
    if (!date) return "-";
    const d = new Date(date);
    if (isNaN(d.getTime())) return "-";

    return d.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusStyle = (status) => {
    if (status === "HADIR") return "bg-green-100 text-green-600";
    if (status === "TELAT") return "bg-yellow-100 text-yellow-600";
    return "bg-red-100 text-red-600";
  };

  // 🔥 UPDATED EXPORT EXCEL (RAPI VERSION)
  const exportExcel = () => {
    try {
      const exportData = filteredData.map((item) => ({
        Nama: item.user?.name || "-",
        Tanggal: formatDate(item.createdAt),
        CheckIn: formatTime(item.checkIn || item.createdAt),
        CheckOut:
          item.status === "TIDAK HADIR"
            ? "-"
            : item.checkOut
              ? formatTime(item.checkOut)
              : "Belum checkout",

        JamKerja:
          item.checkIn && item.checkOut
            ? (
                (new Date(item.checkOut) - new Date(item.checkIn)) /
                (1000 * 60 * 60)
              ).toFixed(2) + " Jam"
            : "-",

        Aktivitas: item.activity || "-",
        Keterangan: item.reason || "-",

        Status: item.status,
      }));

      // 🔥 DATA MULAI DI BARIS 4 (BIAR GAK KEBAWAH BANGET)
      const worksheet = XLSX.utils.json_to_sheet(exportData, {
        origin: "A4",
      });

      // 🔥 HEADER RAPI
      XLSX.utils.sheet_add_aoa(worksheet, [
        ["LAPORAN ABSENSI SISWA"],
        [`Tanggal: ${formatDate(dateFilter)}`],
        [],
      ]);

      // 🔥 MERGE BIAR CENTER
      worksheet["!merges"] = [
        { s: { r: 0, c: 0 }, e: { r: 0, c: 4 } },
        { s: { r: 1, c: 0 }, e: { r: 1, c: 4 } },
      ];

      // 🔥 AUTO WIDTH (LEBIH PROPORSIONAL)
      worksheet["!cols"] = [
        { wch: 25 },
        { wch: 18 },
        { wch: 12 },
        { wch: 18 },
        { wch: 15 },
        { wch: 50 },
        { wch: 30 },
        { wch: 15 },
      ];

      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Attendance");

      const excelBuffer = XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });

      const blob = new Blob([excelBuffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
      });

      saveAs(blob, `attendance_${dateFilter}.xlsx`);
    } catch (err) {
      console.log("EXPORT ERROR:", err);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Attendance Management
          </h1>
          <p className="text-sm text-gray-400">Monitor all user attendance</p>
        </div>

        <div className="flex gap-2 flex-wrap items-center">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="border px-3 py-2 rounded-lg text-sm"
          />

          <input
            type="text"
            placeholder="Cari nama..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-2 rounded-lg text-sm"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border px-3 py-2 rounded-lg text-sm"
          >
            <option value="ALL">Semua</option>
            <option value="HADIR">Hadir</option>
            <option value="TELAT">Telat</option>
            <option value="TIDAK HADIR">Tidak Hadir</option>
          </select>

          <button
            onClick={exportExcel}
            className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-600"
          >
            Export Excel
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white shadow rounded-xl overflow-hidden flex flex-col min-h-[500px]">
        <div className="flex-1">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
              <tr>
                <th className="p-4">User</th>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Jam Kerja</th>
                <th>Aktivitas</th>
                <th>Keterangan</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center p-4 text-gray-400">
                    No attendance data
                  </td>
                </tr>
              ) : (
                paginatedData.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t odd:bg-white even:bg-gray-50 hover:bg-gray-100 transition"
                  >
                    <td className="p-4 font-medium text-gray-700">
                      {item.user?.name || "-"}
                    </td>

                    <td>{formatDate(item.createdAt)}</td>

                    <td>{formatTime(item.checkIn || item.createdAt)}</td>

                    <td>
                      {item.status === "TIDAK HADIR" ? (
                        "-"
                      ) : item.checkOut ? (
                        formatTime(item.checkOut)
                      ) : (
                        <span className="text-gray-400 text-xs italic">
                          Belum checkout
                        </span>
                      )}
                    </td>

                    <td>
                      {item.checkIn && item.checkOut
                        ? (
                            (new Date(item.checkOut) - new Date(item.checkIn)) /
                            (1000 * 60 * 60)
                          ).toFixed(2) + " Jam"
                        : "-"}
                    </td>

                    <td className="max-w-xs">
                      <div className="truncate">{item.activity || "-"}</div>
                    </td>

                    <td>{item.reason || "-"}</td>

                    <td>
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-medium ${getStatusStyle(
                          item.status,
                        )}`}
                      >
                        {item.status || "-"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        {totalPage > 1 && (
          <div className="flex justify-between items-center p-4 border-t">
            <span className="text-sm text-gray-400">
              Showing {paginatedData.length} of {filteredData.length} data
            </span>

            <div className="flex gap-2 items-center">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1}
                className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
              >
                Prev
              </button>

              {[...Array(totalPage)].map((_, i) => {
                const pageNum = i + 1;

                if (
                  pageNum === 1 ||
                  pageNum === totalPage ||
                  Math.abs(pageNum - page) <= 1
                ) {
                  return (
                    <button
                      key={i}
                      onClick={() => setPage(pageNum)}
                      className={`px-3 py-1 rounded ${
                        page === pageNum
                          ? "bg-blue-500 text-white"
                          : "bg-gray-200"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                }

                if (Math.abs(pageNum - page) === 2) {
                  return <span key={i}>...</span>;
                }

                return null;
              })}

              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPage))}
                disabled={page === totalPage}
                className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Attendance;
