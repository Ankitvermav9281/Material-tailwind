import { shili } from "./data/shili";
import useDarkMode from "../hooks/useDarkMode";

const Mysklils = () => {
  const [dark, setDark] = useDarkMode();

  return (
    <div className="max-w-8xl bg-white text-black py-12  dark:bg-gray-900 dark:text-white mx-auto px-6 ">
      {/* Header Section */}
      <div className="text-center ">
        <h6 className="uppercase text-xl font-bold p-5">My Skills</h6>
        <h1 className="font-extrabold text-3xl md:text-4xl mb-4">What I Do</h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-8xl mx-auto text-2xl p-4">
          I'm not just a developer; I'm a digital dreamweaver. Crafting immersive
          online experiences is not just a job but my calling. Discover below how
          I can help you.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {shili.map((item) => (
          <div
            key={item.value}
            className="p-6 rounded-lg bg-gray-100 dark:bg-gray-800 transition duration-300 transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="flex items-center justify-center bg-gray-900 dark:bg-gray-200 text-white dark:text-gray-900 rounded-full mx-auto mb-4 w-20 h-20 text-2xl transition duration-300 transform hover:rotate-12 hover:scale-110">
              <i>{item.finger}</i>
            </div>
            <h5 className="font-bold text-lg">{item.name}</h5>
            <p className="text-gray-600 dark:text-gray-400">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mysklils;
