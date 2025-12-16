import img1 from "../assets/logos/logo-coinbase.svg";
import img2 from "../assets/logos/logo-spotify.svg";
import img3 from "../assets/logos/logo-pinterest.svg";
import img4 from "../assets/logos/logo-google.svg";
import img5 from "../assets/logos/logo-amazon.svg";
import img6 from "../assets/logos/logo-netflix.svg";
import useDarkMode from "../hooks/useDarkMode";
const Trusted = () => {
  const [dark, setDark] = useDarkMode();
  return (
    <section className="py-12 bg-white text-black dark:bg-gray-900 dark:text-white   ">
      <div className="px-6 text-center">
        <p className="text-xl font-semibold bg-white text-black dark:bg-gray-900 dark:text-white   uppercase mb-2">
          POPULAR CLIENTS
        </p>

        <h2 className="text-4xl font-semibold bg-white text-black dark:bg-gray-900 dark:text-white  mb-10">
          Trusted by over 10,000+ clients
        </h2>

        <div className="flex flex-wrap justify-center items-center gap-12">
          {[img1, img2, img3, img4, img5, img6].map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Client ${index + 1}`}
              className="h-24 object-contain filter grayscale transition duration-300 ease-in-out hover:grayscale-0 hover:scale-110"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trusted;
