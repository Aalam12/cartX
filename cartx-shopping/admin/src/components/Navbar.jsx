import React from "react";
import { assets } from "../assets/assets";
import { FiLogOut } from "react-icons/fi"; // logout icon

const Navbar = ({ setToken }) => {
  return (
    <div className="flex items-center py-2 px-[4%] justify-between">
      <h1 className="text-3xl font-bold font-serif text-gray-200 tracking-wider hover:scale-105 transition-transform duration-300">cart<span className="text-pink-500">X</span></h1>

      <button
        onClick={() => setToken("")}
        className="flex items-center gap-2 bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm  hover:bg-gray-700 transition cursor-pointer"
      >
        <FiLogOut className="text-lg" /> {/* Icon */}
        Logout
      </button>
    </div>
  );
};

export default Navbar;
