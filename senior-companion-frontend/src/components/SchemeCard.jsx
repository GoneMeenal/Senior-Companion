const SchemeCard = ({
  icon: Icon,
  title,
  description,
  buttonText,
  onClick,
}) => {
  return (
    <div
      className="w-full bg-white rounded-2xl shadow-md p-6 flex flex-col items-start
                 transition-transform duration-200 ease-out hover:scale-[1.02]"
    >
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-4">
        {Icon &&
          (typeof Icon === "function" ? (
            <Icon className="text-blue-500 text-xl" />
          ) : (
            <span className="text-blue-500 text-xl">{Icon}</span>
          ))}
      </div>

      <h3 className="text-xl font-bold text-gray-900">
        {title}
      </h3>

      {description && (
        <p className="mt-2 text-base text-gray-600">
          {description}
        </p>
      )}

      {buttonText && (
        <button
          onClick={onClick}
          className="mt-5 bg-blue-500 hover:bg-blue-600 text-white text-base font-semibold px-5 py-2.5 rounded-full transition-colors duration-200 self-start cursor-pointer"
        >
          {buttonText}
        </button>
      )}
    </div>
  );
};

export default SchemeCard;