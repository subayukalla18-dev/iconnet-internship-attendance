import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../services/api";

import logoBUMN from "../../assets/Logo BUMN.png";
import logoPLN from "../../assets/Logo PLN.png";
import logoIconnet from "../../assets/Logo ICONNET.png";
import bgWeb from "../../assets/BACKGROUND WEB.png";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      const { access_token, user } = res.data;

      // 🔥 SIMPAN TOKEN & USER
      localStorage.setItem("token", access_token);
      localStorage.setItem("user", JSON.stringify(user));

      console.log("LOGIN SUCCESS:", user);

      // 🔥 FIX ROLE HANDLING (PENTING BANGET)
      if (user.role === "ADMIN" || user.role === "SUPER_ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/app/home");
      }

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Login Gagal");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative px-4"
      style={{ backgroundImage: `url(${bgWeb})` }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* LOGO */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-3 bg-white/90 px-4 py-2 rounded-xl shadow">
        <img src={logoIconnet} className="h-8 md:h-10" alt="iconnet" />
        <img src={logoBUMN} className="h-6 md:h-8" alt="bumn" />
        <img src={logoPLN} className="h-6 md:h-8" alt="pln" />
      </div>

      {/* CONTENT */}
      <div className="relative w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-center z-10">

        {/* LEFT TEXT */}
        <div className="hidden lg:block text-white">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Internship Attendance System
          </h1>

          <p className="text-base opacity-90 max-w-md leading-relaxed">
            Platform absensi digital untuk mahasiswa magang ICONNET
            untuk monitoring kehadiran secara real-time.
          </p>
        </div>

        {/* LOGIN CARD */}
        <div className="flex justify-center">
          <div className="w-full max-w-md bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-6 md:p-8">

            {/* HEADER */}
            <div className="text-center mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800">
                Welcome Back 👋
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Login to your account
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleLogin} className="space-y-4">

              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="submit"
                className="w-full bg-teal-600 py-3 rounded-xl text-white font-semibold hover:bg-teal-700 active:scale-95 transition"
              >
                Sign In
              </button>

            </form>

            {/* FOOTER */}
            <p className="text-center text-sm text-gray-600 mt-6">
              Don't have an account?
              <Link to="/register" className="text-teal-600 font-semibold ml-1">
                Sign up
              </Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;