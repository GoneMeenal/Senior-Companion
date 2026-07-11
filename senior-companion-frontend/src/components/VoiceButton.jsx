import { FaMicrophone } from "react-icons/fa";

const VoiceButton = ({ onClick, listening }) => {
  return (
    <button
      onClick={onClick}
      className={`w-20 h-20 rounded-full flex items-center justify-center
                  shadow-lg transition-transform duration-200 ease-out
                  hover:scale-105 active:scale-95 cursor-pointer focus:outline-none
                  ${listening ? "bg-red-500" : "bg-blue-500"}`}
    >
      <FaMicrophone className="text-white text-3xl" />
    </button>
  );
};

export default VoiceButton;