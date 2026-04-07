import { useState } from "react";
import { IoNewspaperSharp } from "react-icons/io5";
import { MdAccountCircle } from "react-icons/md";
import { SiDocsify } from "react-icons/si";
import useDarkMode from "../hooks/useDarkMode";
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [dark, setDark] = useDarkMode();

    return (
        <nav className="bg-white text-black dark:bg-gray-900 dark:text-white shadow-md fixed w-full top-0 left-0 z-50 ">
            <div className="max-w-8xl mx-auto px-20 py-4 flex justify-between items-center">

                {/* Logo */}
                <div className="text-2xl font-bold text-blackh-16 justify-center" >Material Tailwind</div>

                {/* Desktop Menu */}
                <ul className="hidden bg-white text-black dark:bg-gray-900 dark:text-white md:flex items-center space-x-7 text-gray-700    font-medium">
                    <li className=" cursor-pointer md:flex text-lg mt-1 "><IoNewspaperSharp className="mt-1 w-6 h-6 mr-2" />page</li>
                    <li className=" cursor-pointer md:flex text-lg mt-1"> <MdAccountCircle className="mt-0 w-7 h-7 mr-1" /> Account</li>
                    <li className=" cursor-pointer md:flex text-lg mt-1"> <SiDocsify className="mt-1 w-6 h-6 mr-2" />docs</li>
                </ul>
                <div className="hidden md:flex items-center space-x-6">
                    <button className=" text- px-4 py-black rounded hover:bg-slate-300 hover:h-9 transition ml-auto">
                        SIGN UP
                    </button>
                    <button className="bg-black text-white px-4 py-2 rounded hover:bg-black transition ml-auto">
                        Blocks
                    </button>

                    <button
                        onClick={() => setDark(!dark)}
                        className="px-4 py-2 rounded bg-blue-500 text-white"
                    >
                        {dark ? " 🌞" : " 🌙"}
                    </button>
                </div>
                {/* Mobile Menu Button */}
                    <button
                            onClick={() => setDark(!dark)}
                            className="md:hidden rounded bg-blue-500 text-2xl  ml-28 text-white"
                        >
                            {dark ? " 🌞" : " 🌙"}
                        </button>
                    
                    <button
                        className="md:hidden text-gray-700 text-2xl"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? "✖" : "☰"}
                    </button>
                </div>

            {/* Mobile Menu with Animation */}
            <div
                className={`md:hidden bg-white bg-white text-black dark:bg-gray-900 dark:text-white  shadow-md overflow-hidden transition-all duration-1000 ${isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                
                <ul className="flex flex-col space-y-4 bg-white text-black dark:bg-gray-900 dark:text-white py-4 px-6 text-gray-700 font-medium">
                    <li className="cursor-pointer flex items-center text-lg">
                        <IoNewspaperSharp className="w-6 h-6 mr-2" /> Page
                    </li>

                    <li className="cursor-pointer flex items-center text-lg">
                        <MdAccountCircle className="w-7 h-7 mr-2" /> Account
                    </li>

                    <li className="cursor-pointer flex items-center text-lg">
                        <SiDocsify className="w-6 h-6 mr-2" /> Docs
                    </li>

                    <li className="flex items-center space-x-2">
                        <button className="px-4 py-2 rounded hover:bg-slate-300 transition">
                            SIGN UP
                        </button>
                        <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition">
                            Blocks
                        </button>
                    </li>
                </ul>


            </div>
        </nav>
    );
};

export default Navbar;
