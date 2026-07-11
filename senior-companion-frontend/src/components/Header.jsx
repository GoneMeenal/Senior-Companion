import { FaUserCircle } from "react-icons/fa";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full h-[70px] bg-white shadow-sm px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-lg">S</span>
        </div>
        <span className="text-lg sm:text-xl font-bold text-gray-900">
          Sahayam
        </span>
      </div>

      <div className="flex items-center">
        <FaUserCircle className="text-gray-400 text-3xl cursor-pointer hover:text-gray-500 transition-colors duration-200" />
      </div>
    </header>
  );
};

export default Header;