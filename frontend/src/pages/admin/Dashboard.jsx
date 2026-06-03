import { useEffect, useState } from "react";
import API from "../../services/api";

import StatCard from "../../components/dashboard/StatCard";
import ChartPie from "../../components/dashboard/ChartPie";
import ChartBar from "../../components/dashboard/ChartBar";
import RecentTable from "../../components/dashboard/RecentTable";

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    todayHadir: 0,
    todayTidak: 0,
  });

  const [notPresent, setNotPresent] = useState([]);
  const [monthly, setMonthly] = useState([]);

  const [todayHadir, setTodayHadir] = useState(0);
  const [todayTelat, setTodayTelat] = useState(0);
  const [todayTidak, setTodayTidak] = useState(0);

  const [selectedMonth, setSelectedMonth] = useState("");

  const [attendanceData, setAttendanceData] = useState([]);
  const [usersData, setUsersData] = useState([]);

  const [loading, setLoading] = useState(true);

  // =========================
  // REALTIME CLOCK
  // =========================
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // =========================
  // GREETING
  // =========================
  const getGreeting = () => {
    const hour = currentTime.getHours();

    if (hour < 12) return "Good Morning";
    if (hour < 15) return "Good Afternoon";
    if (hour < 18) return "Good Evening";

    return "Good Night";
  };

  // =========================
  // FORMAT DATE
  // =========================
  const formattedDate = currentTime.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const formattedTime = currentTime.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const getDate = (item) => {
    return new Date(item.createdAt);
  };

  const isToday = (date) => {
    const today = new Date();

    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const getStatus = (date) => {
    return "HADIR";
  };

  const isWeekday = (date) => {
    const day = date.getDay();

    return day !== 0 && day !== 6;
  };

  const getMonthKey = (date) =>
    date.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "2-digit",
    });

  const processMonthly = (attendance, students) => {
    const map = {};

    attendance.forEach((item) => {
      const date = getDate(item);

      if (!isWeekday(date)) return;

      const month = date.toLocaleDateString("id-ID", {
        month: "short",
      });

      if (!map[month]) {
        map[month] = {
          month,
          hadir: new Set(),
        };
      }

      map[month].hadir.add(item.userId);
    });

    return Object.values(map).map((m) => {
      const hadir = m.hadir.size;
      const tidak = students.length - hadir;

      return {
        month: m.month,
        hadir,
        telat: 0,
        tidak: tidak >= 0 ? tidak : 0,
      };
    });
  };

  const fetchData = async () => {
    try {
      const [attendanceRes, usersRes] = await Promise.all([
        API.get("/attendance/all"),
        API.get("/users"),
      ]);

      const attendance = attendanceRes.data || [];
      const users = usersRes.data || [];

      setAttendanceData(attendance);
      setUsersData(users);

      const students = users.filter((u) => u.role === "STUDENT");

      const todayMap = new Map();

      attendance.forEach((item) => {
        const date = getDate(item);

        if (!isWeekday(date)) return;
        if (!isToday(date)) return;

        if (!todayMap.has(item.userId)) {
          todayMap.set(item.userId, item);
        }
      });

      const hadirTotal = todayMap.size;
      const hadirIds = new Set(todayMap.keys());

      const notPresentUsers = students.filter((u) => !hadirIds.has(u.id));

      setStats({
        totalUsers: students.length,
        todayHadir: hadirTotal,
        todayTidak: notPresentUsers.length,
      });

      setTodayHadir(hadirTotal);
      setTodayTelat(0);
      setTodayTidak(notPresentUsers.length);

      const recent = [
        ...attendance
          .filter((a) => isToday(getDate(a)))
          .map((a) => ({
            name: users.find((u) => u.id === a.userId)?.name || "-",
            status: "HADIR",
            date: getDate(a),
          })),

        ...notPresentUsers.map((u) => ({
          name: u.name,
          status: "TIDAK HADIR",
          date: "-",
        })),
      ];

      setNotPresent(recent);

      const filtered = selectedMonth
        ? attendance.filter((item) => {
            const date = getDate(item);

            return getMonthKey(date) === selectedMonth;
          })
        : attendance;

      setMonthly(processMonthly(filtered, students));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedMonth]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[300px]">
        <p className="text-gray-400 text-sm animate-pulse">
          Loading dashboard...
        </p>
      </div>
    );
  }

  const percent = stats.totalUsers
    ? Math.round((stats.todayHadir / stats.totalUsers) * 100)
    : 0;

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* LEFT */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            {getGreeting()}, Super Admin 👋
          </h1>

          <p className="text-gray-500 mt-1">
            Realtime Internship Attendance Monitoring
          </p>

          <p className="text-sm text-gray-400 mt-2">{formattedDate}</p>
        </div>

        {/* RIGHT */}
        <div className="bg-white px-5 py-4 rounded-2xl shadow-sm border border-gray-100 min-w-[180px]">
          <p className="text-xs text-gray-400 mb-1">Realtime Clock</p>

          <h2 className="text-2xl font-bold text-gray-800 tracking-wide">
            {formattedTime}
          </h2>
        </div>
      </div>

      {/* STAT */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Student" value={stats.totalUsers} type="blue" />

        <StatCard
          title="Hadir Hari Ini"
          value={`${stats.todayHadir}/${stats.totalUsers}`}
          subtitle={`${percent}%`}
          type="green"
        />

        <StatCard title="Belum Absen" value={stats.todayTidak} type="red" />
      </div>

      {/* CHART */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartBar data={monthly} />
        </div>

        <ChartPie hadir={todayHadir} telat={todayTelat} tidak={todayTidak} />
      </div>

      {/* TABLE */}
      <RecentTable data={notPresent} />
    </div>
  );
}

export default Dashboard;
