import { Users, CheckCircle, XCircle } from "lucide-react";

const icons = {
  blue: <Users size={28} />,
  green: <CheckCircle size={28} />,
  red: <XCircle size={28} />,
};

const colors = {
  blue: "from-blue-500 to-blue-400",
  green: "from-green-500 to-green-400",
  red: "from-red-500 to-red-400",
};

const glow = {
  blue: "shadow-blue-200",
  green: "shadow-green-200",
  red: "shadow-red-200",
};

const StatCard = ({ title, value, subtitle, type = "blue" }) => {
  return (
    <div
      className={`bg-white rounded-2xl p-6 flex justify-between items-center 
      shadow-md hover:shadow-xl transition duration-300 ${glow[type]}`}
    >

      {/* TEXT */}
      <div>
        <p className="text-gray-500 text-sm">
          {title}
        </p>

        <h2 className="text-3xl font-bold text-gray-800 mt-1">
          {value}
        </h2>

        {subtitle && (
          <p className="text-xs text-gray-400 mt-1">
            {subtitle}
          </p>
        )}
      </div>

      {/* ICON */}
      <div
        className={`relative p-3 rounded-xl bg-gradient-to-r ${colors[type]} text-white`}
      >
        {/* glow effect */}
        <div className="absolute inset-0 rounded-xl blur-md opacity-30 bg-white"></div>

        <div className="relative z-10">
          {icons[type]}
        </div>
      </div>

    </div>
  );
};

export default StatCard;