import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaEnvelope } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 z-50">
      {/* Top Email Bar */}
      <div className="bg-gradient-to-r from-[#8C4DBF] to-[#A16BD6] text-white text-sm py-2 shadow-md">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-center md:justify-end items-center space-y-1 md:space-y-0 md:space-x-6">
          {/* Email */}
          <div className="flex items-center space-x-2">
            <FaEnvelope className="text-yellow-300" />
            <a
              href="mailto:info@prasunmultiservices.com"
              className="hover:text-yellow-300 font-medium transition-colors duration-300"
            >
              prasunmultiservices@gmail.com
            </a>
          </div>

          {/* Mobile Number */}
          <div className="flex items-center space-x-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-yellow-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h1.28a1 1 0 01.948.684l1.072 3.216a1 1 0 01-.272 1.06l-1.32 1.32a16.992 16.992 0 006.36 6.36l1.32-1.32a1 1 0 011.06-.272l3.216 1.072A1 1 0 0121 17.72V19a2 2 0 01-2 2h-1C9.163 21 3 14.837 3 7V5z"
              />
            </svg>
            <a
              href="tel:+911234567890"
              className="hover:text-yellow-300 font-medium transition-colors duration-300"
            >
              +91 94204 15864
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-[#662D91] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

          {/* Logo / Brand */}
          <Link to="/" className="flex items-center space-x-3">
            <img
              src="/logo.jpg"
              alt="Prasun Multiservices"
              className="h-10 w-auto"
            />
            <span className="text-xl font-bold text-white hover:text-[#3FB24A] transition-colors duration-300">
              Prasun Multiservices
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-[#3FB24A] transition-colors duration-300">
              Home
            </Link>
            <Link to="/about" className="hover:text-[#3FB24A] transition-colors duration-300">
              About
            </Link>
            <Link to="/service" className="hover:text-[#3FB24A] transition-colors duration-300">
              Services
            </Link>
            <Link to="/gallery" className="hover:text-[#3FB24A] transition-colors duration-300">
              Gallery
            </Link>
            <Link to="/contact" className="hover:text-[#3FB24A] transition-colors duration-300">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#662D91] px-4 pb-4 space-y-3 border-t border-white/20">
            <Link
              to="/"
              className="block hover:text-[#3FB24A] transition-colors duration-300"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block hover:text-[#3FB24A] transition-colors duration-300"
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/service"
              className="block hover:text-[#3FB24A] transition-colors duration-300"
              onClick={() => setMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              to="/gallery"
              className="block hover:text-[#3FB24A] transition-colors duration-300"
              onClick={() => setMenuOpen(false)}
            >
              Gallery
            </Link>
            <Link
              to="/contact"
              className="block hover:text-[#3FB24A] transition-colors duration-300"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
