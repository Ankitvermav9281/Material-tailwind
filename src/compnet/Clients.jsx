import img1 from "../assets/logos/logo-coinbase.svg";
import img2 from "../assets/logos/logo-spotify.svg";
import img3 from "../assets/logos/logo-pinterest.svg";
import img4 from "../assets/logos/logo-google.svg";
import img5 from "../assets/logos/logo-amazon.svg";
import img6 from "../assets/logos/logo-netflix.svg";

const Clients = () => {
  return (
    <section className="py-12 bg-white w-full text-black dark:bg-gray-900 dark:text-white">
      <div className="px-4 sm:px-6 lg:px-8 text-center max-w-full mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-12 sm:mb-16">
          My awesome clients
        </h2>

        <div className="flex flex-wrap xl:flex-nowrap justify-center items-center gap-8 sm:gap-12">
          {[img1, img2, img3, img4, img5, img6].map((logo, index) => (
            <div
              key={index}
              className="w-40 sm:w-48 md:w-52 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800 p-6 shadow-sm transition duration-300 hover:shadow-2xl hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <img
                src={logo}
                alt={`Client ${index + 1}`}
                className="h-20 sm:h-24 md:h-28 object-contain transform transition duration-300 ease-in-out hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
