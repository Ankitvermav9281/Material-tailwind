import useDarkMode from "../hooks/useDarkMode";
const Footer = () => {
  const [dark, setDark] = useDarkMode();
  return (
    <footer className="bg-white text-black dark:bg-gray-900 dark:text-white  py-6 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-4 md:flex-row md:justify-between">
        
        {/* Left Side - Copyright */}
        <p className="text-sm bg-white text-black dark:bg-gray-900 dark:text-white text-center md:text-left">
          © 2025 Made with <span className="font-semibold">Material Tailwind</span> by{" "}
          <span className="font-semibold">Creative Tim</span>
        </p>

        {/* Right Side - Navigation */}
        <nav className="flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-8">
          <a href="#home" className="hover:t   transition">
            Home
          </a>
          <a href="#about" className="hover:text-blue-600 transition">
            About Us
          </a>
          <a href="#blog" className="hover:text-blue-600 transition">
            Blog
          </a>
          <a href="#services" className="hover:text-blue-600 transition">
            Services
          </a>
          <a href="#contact" className="hover:text-blue-600 transition">
            Contact
          </a>
          <button className="bg-black text-white px-4 py-1 rounded-lg hover:bg-gray-800 transition">
            SUBSCRIBE
          </button>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
