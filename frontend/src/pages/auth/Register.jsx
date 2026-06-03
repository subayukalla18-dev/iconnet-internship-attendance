import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../services/api";

import logoBUMN from "../../assets/Logo BUMN.png";
import logoPLN from "../../assets/Logo PLN.png";
import logoIconnet from "../../assets/Logo ICONNET.png";
import bgWeb from "../../assets/BACKGROUND WEB.png";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [npm, setNpm] = useState("");
  const [university, setUniversity] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", {
        name,
        email,
        password,
        npm,
        university,
      });

      alert("✅ Register berhasil");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Register gagal");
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
        <img src={logoIconnet} className="h-8 md:h-10" />
        <img src={logoBUMN} className="h-6 md:h-8" />
        <img src={logoPLN} className="h-6 md:h-8" />
      </div>

      {/* CONTENT */}
      <div className="relative w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-center z-10">

        {/* LEFT TEXT (desktop only) */}
        <div className="hidden lg:block text-white">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Join Internship Attendance
          </h1>

          <p className="text-base opacity-90 max-w-md leading-relaxed">
            Create your account to start managing attendance,
            check-in, and reports in real-time.
          </p>
        </div>

        {/* REGISTER CARD */}
        <div className="flex justify-center">
          <div className="w-full max-w-md bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-6 md:p-8">

            {/* HEADER */}
            <div className="text-center mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800">
                Create Account ✨
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Internship Attendance ICONNET
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleRegister} className="space-y-4">

              <input
                type="text"
                placeholder="Full Name"
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                onChange={(e) => setName(e.target.value)}
              />

              <input
                type="email"
                placeholder="Email"
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="password"
                placeholder="Password"
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                onChange={(e) => setPassword(e.target.value)}
              />

              <input
                type="text"
                placeholder="NPM"
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                onChange={(e) => setNpm(e.target.value)}
              />

              <input
                type="text"
                placeholder="University"
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                onChange={(e) => setUniversity(e.target.value)}
              />

              <button className="w-full bg-teal-600 py-3 rounded-xl text-white font-semibold hover:bg-teal-700 active:scale-95 transition">
                Register
              </button>

            </form>

            {/* FOOTER */}
            <p className="text-center text-sm text-gray-600 mt-6">
              Already have an account?
              <Link to="/" className="text-teal-600 font-semibold ml-1">
                Login
              </Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Register;