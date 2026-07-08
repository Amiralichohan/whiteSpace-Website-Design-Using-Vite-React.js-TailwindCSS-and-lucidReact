import Logo from "../assets/Pictures/Logo.png";
import { ChevronDown } from 'lucide-react';
const Navbar = () => {
  return (
    <div className="nav mb-10 p-8 flex justify-between ">
      <div className="logo">
        <img src={Logo} alt="" />
      </div>
      <div className="links flex gap-15">
        <a
          href="#"
          className="flex gap-2 text-gray-300 text-lg font-semibold hover:text-gray-500 transition duration-300"
        >
         Product
          <span className="mt-1 ">< ChevronDown /></span>
        
        </a>
        <a
          href="#"
          className="flex gap-2 text-gray-300 text-lg font-semibold hover:text-gray-500 transition duration-300"
        >
          Solution
          <span className="mt-1 ">< ChevronDown /></span>
        </a>
        <a
          href="#"
          className="flex gap-2 text-gray-300 text-lg font-semibold hover:text-gray-500 transition duration-300"
        >
          Resources
          <span className="mt-1 ">< ChevronDown /></span>
        </a>
        <a
          href="#"
          className="flex gap-2 text-gray-300 text-lg font-semibold hover:text-gray-500 transition duration-300"
        >
          Pricing
          <span className="mt-1 ">< ChevronDown /></span>
        </a>
      </div>

      <div className="button flex gap-4">
        <div className="login">
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300">
            Login
          </button>
        </div>
        <div className="Try">
          <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition duration-300">
            Try Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
