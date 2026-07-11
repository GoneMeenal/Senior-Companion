import { useNavigate } from "react-router-dom";

const Splash = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#2563EB] flex flex-col items-center justify-center px-6 text-center">
      {/* Logo */}
      <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center shadow-xl mb-8">
        <span className="text-[#2563EB] font-bold text-5xl">S</span>
      </div>

      {/* App Name */}
      <h1 className="text-5xl font-bold text-white mb-4">
        Sahayam
      </h1>

      {/* Tagline */}
      <p className="text-lg text-blue-100 max-w-sm leading-relaxed mb-12">
        Your caring companion for a healthier, safer, and happier everyday
        life.
      </p>

      {/* Continue Button */}
      <button
        onClick={() => navigate("/home")}
        className="bg-white text-[#2563EB] font-bold text-xl px-12 py-4 rounded-full shadow-xl hover:scale-105 active:scale-95 transition-transform duration-200"
      >
        Continue
      </button>
    </div>
  );
};

export default Splash;