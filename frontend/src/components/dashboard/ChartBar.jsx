import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  LabelList,
} from "recharts";

// =========================
// 🔥 TOOLTIP CLEAN (SAFE)
// =========================
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const hadir = payload.find((p) => p.dataKey === "hadir")?.value || 0;
    const telat = payload.find((p) => p.dataKey === "telat")?.value || 0;
    const tidak = payload.find((p) => p.dataKey === "tidak")?.value || 0;

    return (
      <div className="bg-white p-3 rounded-xl shadow-lg border text-sm">
        <p className="font-semibold mb-2 text-gray-700">{label}</p>

        <div className="space-y-1">
          <p className="text-green-600">● Hadir: {hadir}</p>
          {telat > 0 && (
            <p className="text-yellow-500">● Telat: {telat}</p>
          )}
          <p className="text-red-500">● Tidak: {tidak}</p>
        </div>
      </div>
    );
  }
  return null;
};

// =========================
// 🔥 COMPONENT
// =========================
const ChartBar = ({ data = [] }) => {

  // 🔥 DETECT LABEL TYPE
  const getLabelKey = () => {
    if (!data.length) return "month";
    if (data[0].day) return "day";
    if (data[0].month) return "month";
    return "month";
  };

  const labelKey = getLabelKey();

  // 🔥 DYNAMIC TITLE
  const getTitle = () => {
    if (!data.length) return "Presensi";
    if (data[0].day) return "Presensi Harian";
    if (data[0].month) return "Presensi Bulanan";
    return "Presensi";
  };

  // 🔥 EMPTY STATE
  if (!data || data.length === 0) {
    return (
      <div className="bg-white shadow-xl rounded-2xl p-6 h-[260px] flex items-center justify-center">
        <p className="text-gray-400 text-sm">
          Tidak ada data untuk ditampilkan
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-xl rounded-2xl p-5">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold text-gray-700 text-sm">
          {getTitle()}
        </h2>

        <span className="text-xs text-gray-400">
          Senin - Jumat
        </span>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={data}
          barSize={24}
          barGap={6}
        >

          {/* GRID */}
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#e5e7eb"
          />

          {/* AXIS */}
          <XAxis
            dataKey={labelKey}
            tick={{ fontSize: 11 }}
          />
          <YAxis
            tick={{ fontSize: 11 }}
            allowDecimals={false}
          />

          {/* TOOLTIP */}
          <Tooltip content={<CustomTooltip />} />

          {/* LEGEND */}
          <Legend wrapperStyle={{ fontSize: "11px" }} />

          {/* HADIR */}
          <Bar
            dataKey="hadir"
            stackId="a"
            fill="#22c55e"
            radius={[5, 5, 0, 0]}
            name="Hadir"
          >
            <LabelList
              dataKey="hadir"
              position="top"
              formatter={(val) => (val > 0 ? val : "")}
              style={{ fontSize: "10px" }}
            />
          </Bar>

          {/* TELAT */}
          <Bar
            dataKey="telat"
            stackId="a"
            fill="#facc15"
            name="Telat"
          >
            <LabelList
              dataKey="telat"
              position="top"
              formatter={(val) => (val > 0 ? val : "")}
              style={{ fontSize: "10px" }}
            />
          </Bar>

          {/* TIDAK */}
          <Bar
            dataKey="tidak"
            stackId="a"
            fill="#ef4444"
            radius={[5, 5, 0, 0]}
            name="Tidak Hadir"
          >
            <LabelList
              dataKey="tidak"
              position="top"
              formatter={(val) => (val > 0 ? val : "")}
              style={{ fontSize: "10px" }}
            />
          </Bar>

        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartBar;