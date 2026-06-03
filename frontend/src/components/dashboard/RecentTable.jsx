import { useState, useEffect } from "react";

const RecentTable = ({ data = [] }) => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const perPage = 8; // 🔥 samain attendance

  // 🔥 FILTER + SORT (TERBARU DI ATAS)
  const filteredData = (data || [])
    .filter((item) => item?.name?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const dateA = new Date(a?.date || a?.createdAt || a?.checkIn || 0);
      const dateB = new Date(b?.date || b?.createdAt || b?.checkIn || 0);
      return dateB - dateA; // 🔥 DESC (TERBARU DULU)
    });

  const totalPage = Math.ceil(filteredData.length / perPage);

  // 🔥 RESET PAGE
  useEffect(() => {
    setPage(1);
  }, [data, search]);

  const paginated = filteredData.slice((page - 1) * perPage, page * perPage);

  // 🔥 STATUS STYLE
  const getStatusStyle = (status) => {
    if (status === "HADIR") return "bg-green-100 text-green-600";

    if (status === "TELAT") return "bg-yellow-100 text-yellow-600";

    if (status === "TIDAK HADIR" || status === "TIDAK")
      return "bg-red-100 text-red-600";

    return "bg-gray-100 text-gray-600";
  };

  // 🔥 FORMAT DATE
  const formatDate = (item) => {
    const rawDate = item?.date || item?.createdAt || item?.checkIn;

    if (!rawDate) return "-";

    try {
      const d = new Date(rawDate);

      if (isNaN(d.getTime())) return "-";

      return d.toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "-";
    }
  };

  // 🔥 NAVIGATION
  const nextPage = () => {
    if (page < totalPage) setPage(page + 1);
  };

  const prevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
        <h2 className="font-semibold">Presensi Terbaru</h2>

        <input
          type="text"
          placeholder="Cari nama..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-500 border-b">
              <th className="py-3 text-left">Nama</th>
              <th className="py-3 text-left">Tanggal</th>
              <th className="py-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {paginated.length > 0 ? (
              paginated.map((item, i) => (
                <tr
                  key={item.id || i}
                  className="border-b hover:bg-gray-50 transition"
                >
                  {/* NAMA */}
                  <td className="py-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-semibold">
                      {item?.name?.charAt(0)?.toUpperCase() || "?"}
                    </div>
                    {item?.name || "-"}
                  </td>

                  {/* DATE */}
                  <td className="py-3 text-gray-500">{formatDate(item)}</td>

                  {/* STATUS */}
                  <td className="py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(
                        item?.status,
                      )}`}
                    >
                      {item?.status || "-"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center py-6 text-gray-400">
                  Tidak ada data
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {totalPage > 1 && (
        <div className="flex justify-end items-center mt-4 gap-2">
          <button
            onClick={prevPage}
            disabled={page === 1}
            className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50 text-sm"
          >
            Prev
          </button>

          <span className="text-sm text-gray-500">
            {page} / {totalPage}
          </span>

          <button
            onClick={nextPage}
            disabled={page === totalPage}
            className="px-3 py-1 rounded bg-blue-500 text-white disabled:opacity-50 text-sm"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default RecentTable;
