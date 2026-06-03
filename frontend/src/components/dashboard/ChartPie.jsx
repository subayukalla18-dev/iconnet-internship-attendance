import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// =========================
// 🔥 COLORS
// =========================
const COLORS = {
  hadir: "#22c55e",
  telat: "#facc15",
  tidak: "#ef4444",
};

// =========================
// 🔥 TOOLTIP (SAFE)
// =========================
const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="bg-white p-3 rounded-xl shadow-lg border text-sm">
      {payload.map((entry, index) => (
        <p key={index} style={{ color: entry.payload?.color || "#000" }}>
          ● {entry.name}: {entry.value ?? 0}
        </p>
      ))}
    </div>
  );
};

// =========================
// 🔥 COMPONENT
// =========================
const ChartPie = ({ hadir = 0, telat = 0, tidak = 0 }) => {

  const total = hadir + telat + tidak;

  // 🔥 EMPTY CHECK
  const isEmpty = total === 0;

  // 🔥 SAFE PERCENT
  const percent = !isEmpty
    ? Math.round((hadir / total) * 100)
    : 0;

  // 🔥 DATA
  const data = isEmpty
    ? [
        {
          name: "Kosong",
          value: 1,
          color: "#e5e7eb",
        },
      ]
    : [
        { name: "Hadir", value: hadir, color: COLORS.hadir },
        { name: "Telat", value: telat, color: COLORS.telat },
        { name: "Tidak Hadir", value: tidak, color: COLORS.tidak },
      ];

  return (
    <div className="bg-white shadow-xl rounded-2xl p-5">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold text-gray-700 text-sm">
          Kehadiran Hari Ini
        </h2>

        <span className="text-xs text-gray-400">
          Real-time
        </span>
      </div>

      <div className="relative w-full h-[260px]">

        <ResponsiveContainer>
          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              innerRadius={65}
              outerRadius={95}
              paddingAngle={3}
              stroke="none"
              animationDuration={600}
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={entry.color}
                />
              ))}
            </Pie>

            {/* TOOLTIP */}
            {!isEmpty && (
              <Tooltip content={<CustomTooltip />} />
            )}

          </PieChart>
        </ResponsiveContainer>

        {/* 🔥 CENTER TEXT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-gray-400 text-xs">
            Kehadiran
          </p>

          <h2 className="text-2xl font-bold text-gray-800">
            {percent}%
          </h2>

          <p className="text-xs text-gray-400">
            {hadir} dari {total}
          </p>
        </div>

      </div>

      {/* 🔥 LEGEND */}
      {!isEmpty && (
        <div className="flex justify-center gap-4 mt-4 text-xs">

          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
            Hadir
          </div>

          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
            Telat
          </div>

          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
            Tidak
          </div>

        </div>
      )}

    </div>
  );
};

export default ChartPie;