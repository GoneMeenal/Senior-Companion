
const BigButton = ({ icon: Icon, title, subtitle, color = "#6366F1", onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full h-[90px] bg-white rounded-2xl shadow-md hover:shadow-lg
                 flex items-center gap-4 px-5 transition-transform duration-200
                 ease-out hover:scale-[1.03] active:scale-[0.98] focus:outline-none"
    >
      <div
        className="flex items-center justify-center w-12 h-12 rounded-full shrink-0"
        style={{ backgroundColor: `${color}20` }}
      >
        {Icon && (
          typeof Icon === "function" ? (
            <Icon size={24} color={color} />
          ) : (
            <span style={{ color }} className="text-xl">
              {Icon}
            </span>
          )
        )}
      </div>

      <div className="flex flex-col items-start text-left overflow-hidden">
        <span className="text-xl font-bold text-gray-900">
          {title}
        </span>
        {subtitle && (
          <span className="text-base text-gray-500">
            {subtitle}
          </span>
        )}
      </div>
    </button>
  );
};

export default BigButton;