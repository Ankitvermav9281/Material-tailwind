import React, { useState } from "react";
import saycli from "./data/saycli";
import useDarkMode from "../hooks/useDarkMode";

const Say = () => {
  const [selectedClient, setSelectedClient] = useState(saycli[2]);
  const [dark, setDark] = useDarkMode();

  return (
    <section className="bg-white text-black dark:bg-gray-900 dark:text-white  py-12">
      <div className="max-w-8xl mx-auto px-4 p-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl bg-white text-black dark:bg-gray-900 dark:text-white md:text-4xl font-bold ">
            What Clients Say
          </h2>
          <p className="bg-white text-black dark:bg-gray-900 dark:text-white mt-4 max-w-2xl mx-auto text-base sm:text-lg md:text-xl">
            Discover what clients have to say about their experiences working
            with me. My client's satisfaction is my greatest achievement!
          </p>
        </div>

        {/* Testimonial Content */}
        <div className="grid grid-cols-1 xl:grid-cols-2 items-center gap-10">
          {/* Left Content */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold bg-white text-black dark:bg-gray-900 dark:text-white mb-4">
              Mobile App Development
            </h3>
            <p className="bg-white text-black dark:bg-gray-900 dark:text-white text-base sm:text-lg md:text-xl mb-6">
              {selectedClient.testimonial}
            </p>

            <div>
              <p className="font-semibold text-lg sm:text-xl md:text-2xl bg-white text-black dark:bg-gray-900 dark:text-white">
                {selectedClient.name}
              </p>
              <p className="bg-white text-black dark:bg-gray-900 dark:text-white   text-sm sm:text-base md:text-lg">
                {selectedClient.role}
              </p>
            </div>

            {/* Avatars */}
            <div className="flex flex-wrap gap-3 mt-6">
              {saycli.map((client) => (
                <img
                  key={client.id}
                  src={client.img}
                  alt={client.name}
                  onClick={() => setSelectedClient(client)}
                  className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full border-2 cursor-pointer transition-transform duration-300 
                  ${
                    selectedClient.id === client.id
                      ? "border-blue-500 scale-110"
                      : "border-gray-300 hover:scale-110"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center xl:justify-end">
            <img
              src={selectedClient.img}
              alt={selectedClient.name}
              className="rounded-xl shadow-lg w-64 sm:w-80 md:w-96 xl:w-[420px] h-auto object-cover transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Say;
