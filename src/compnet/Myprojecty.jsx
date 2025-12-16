import { project } from "./data/project";
import useDarkMode from "../hooks/useDarkMode";

const Myprojecty = () => {
  const [dark, setDark] = useDarkMode();

  return (
    <div className="px-4  sm:px-6 bg-white text-black dark:bg-gray-900 dark:text-white lg:px-8"> 
      {/* Header Section */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl mb-4">
          My Projects
        </h2>
        <p className="text-2xl text-gray-600 dark:text-gray-300  max-w-4xl mx-auto">
          Whether you have a mobile app idea that needs to come to life or a website that requires a facelift, I'm here to turn your digital dreams into reality.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {project.map((item) => (
          <div
            key={item.value}
            className="bg-gray-100 dark:bg-gray-800 hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 w-full max-w-sm p-6 rounded-lg flex flex-col justify-between mx-auto"
          >
            {/* Image */}
            <div className="w-full h-48 sm:h-56 mb-4 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
              <img
                src={item.photo}
                alt={item.name}
                className="w-full h-full object-cover transform transition duration-300 hover:scale-110"
              />
            </div>

            {/* Title */}
            <h1 className="text-lg font-bold mb-2">{item.name}</h1>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm sm:text-base">
              {item.value}
            </p>

            {/* Button */}
            <button className="bg-black dark:bg-white dark:text-black text-white font-medium h-10 w-full sm:w-32 rounded-lg transition duration-300 hover:opacity-90 hover:scale-105">
              {item.button}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Myprojecty;
