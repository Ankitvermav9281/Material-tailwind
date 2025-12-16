import { MdOutlineArrowRightAlt } from "react-icons/md";
import { GiNetworkBars } from "react-icons/gi";
import { HiPuzzlePiece } from "react-icons/hi2";
import { LuMousePointerClick } from "react-icons/lu";
import useDarkMode from "../hooks/useDarkMode";

const Rasume = () => {
  const [dark, setDark] = useDarkMode();

  return (
    <section className="bg-white text-black dark:bg-gray-900 dark:text-white grid grid-cols-1 md:grid-cols-2 gap-12 px-6 md:px-16 py-12 items-center">
      {/* Left Section */}
      <div className="space-y-6">
        <h1 className="text-3xl md:text-5xl font-semibold">My Resume</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-xl text-base md:text-lg">
          Highly skilled and creative Web Developer with 5+ years of
          experience in crafting visually stunning and functionally robust
          websites and web applications.
        </p>
        <button className="flex items-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 transition duration-300 shadow-md hover:shadow-lg">
          VIEW MORE
          <MdOutlineArrowRightAlt className="ml-3 w-6 h-6" />
        </button>
      </div>

      {/* Right Section */}
      <div className="space-y-6 pl-2 md:pl-8">
        <div className="flex items-center group">
          <span className="bg-black dark:bg-white h-12 w-12 flex justify-center items-center rounded-lg transition duration-300 group-hover:scale-110 group-hover:rotate-6">
            <GiNetworkBars className="text-white dark:text-black w-6 h-6" />
          </span>
          <p className="ml-4 text-base md:text-lg text-gray-600 dark:text-gray-300">
            Bachelor of Science in Computer Science
          </p>
        </div>

        <div className="flex items-center group">
          <span className="bg-black dark:bg-white h-12 w-12 flex justify-center items-center rounded-lg transition duration-300 group-hover:scale-110 group-hover:rotate-6">
            <HiPuzzlePiece className="text-white dark:text-black w-6 h-6" />
          </span>
          <p className="ml-4 text-base md:text-lg text-gray-600 dark:text-gray-300">
            Certified Web Developer
          </p>
        </div>

        <div className="flex items-center group">
          <span className="bg-black dark:bg-white h-12 w-12 flex justify-center items-center rounded-lg transition duration-300 group-hover:scale-110 group-hover:rotate-6">
            <LuMousePointerClick className="text-white dark:text-black w-6 h-6" />
          </span>
          <p className="ml-4 text-base md:text-lg text-gray-600 dark:text-gray-300">
            Frontend Framework Proficiency Certification
          </p>
        </div>
      </div>
    </section>
  );
};

export default Rasume;
