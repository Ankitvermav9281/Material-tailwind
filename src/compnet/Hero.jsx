import img from "../assets/image/image-7.svg";
import { useState } from "react";
import useDarkMode from "../hooks/useDarkMode";

const Hero = () => {
   const [isOpen, setIsOpen] = useState(false);
   const [dark, setDark] = useDarkMode();
  return (
    <section className="bg-white text-black dark:bg-gray-900 dark:text-white py-28  ">
      <div className="max-w-8xl mx-auto px-2 grid md:grid-cols-2 gap-12 items-center">

        <div className="order-1 md:order-2 bg-white text-black dark:bg-gray-900 dark:text-white flex justify-center items-center ml-8">
          <img
            src={img}
            alt="Portfolio"
            className="rounded-lg shadow-md"
          />
        </div>


        <div className="order-2 md:order-1 bg-white text-black dark:bg-gray-900 dark:text-white p-5 ">
          <h1 className="text-4xl bg-white text-black dark:bg-gray-900 dark:text-white md:text-5xl font-extrabold text-gray-900 mb-6">
            Welcome to my Web <br />
            Development Portfolio!
          </h1>

          <p className="text-gray-500 text-lg mb-6">
            I'm Lily Smith, a passionate web developer based in USA.
            Here, you'll get a glimpse of my journey in the world of web
            development, where creativity meets functionality.
          </p>


          <form className="flex flex-col sm:flex-row items-center mb-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="border bg-white text-black dark:bg-gray-900 dark:text-white border-gray-300 rounded-md px-4 py-2 w-full sm:w-auto sm:flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-black text-white px-6 py-2 rounded-md mt-3 sm:mt-0 sm:ml-3 hover:bg-gray-800 transition"
            >
              REQUIRE OFFER
            </button>
          </form>

          <p className="text-sm text-gray-400">
            Read my{" "}
            <a href="#" className="underline hover:text-gray-600">
              Terms and Conditions
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
