
const HeroCard = ({ greeting, name, subtitle }) => {
  return (
    <div className="w-full bg-white rounded-3xl shadow-md p-8 flex flex-col items-start">
      <p className="text-2xl font-medium text-gray-700">
        {greeting},
      </p>
      <h1 className="text-4xl font-bold text-blue-700 mt-2">
        {name}
      </h1>
      {subtitle && (
        <p className="mt-4 text-lg text-gray-600">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default HeroCard;