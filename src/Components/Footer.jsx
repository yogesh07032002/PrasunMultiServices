import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF,  FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#662D91] to-[#4E1D73] text-white py-14 mt-16 shadow-xl relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-[#3FB24A] opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-[#E02727] opacity-10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-extrabold mb-4 tracking-wide">
            Prasun Multiservices
          </h2>
          <p className="text-sm text-gray-200 leading-relaxed">
            Better Than The Best – Providing top-notch services and solutions
            with a commitment to quality and client satisfaction.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#3FB24A] border-b-2 border-[#3FB24A] inline-block pb-1">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              { name: "Home", link: "/" },
              { name: "About", link: "/about" },
              { name: "Services", link: "/services" },
              { name: "Contact", link: "/contact" },
            ].map((item, index) => (
              <li key={index}>
                <Link
                  to={item.link}
                  className="hover:text-[#3FB24A] transition-all duration-300 hover:pl-1 inline-block"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#3FB24A] border-b-2 border-[#3FB24A] inline-block pb-1">
            Contact Us
          </h3>
          <div className="space-y-3 text-sm text-gray-200">
            <p className="flex items-start gap-2">
              <span className="text-[#3FB24A]">📍</span>
              Phulenagar Gat No. 327, Pune Solapur Road,  
              Loni Kalbhor, Pune 412201, Maharashtra
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#3FB24A]">📞</span>
              9420415864 / 7020735788 / 9175820129 / 9175541480 / 9175541481 
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#3FB24A]">✉</span>
              <a
                href="mailto:prasunmultiservices@gmail.com"
                className="hover:text-[#3FB24A] transition-colors"
              >
                prasunmultiservices@gmail.com
              </a>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#3FB24A]">🌐</span>
              <a
                href="http://www.prasunmultiservices.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#3FB24A] transition-colors"
              >
                www.prasunmultiservices.org
              </a>
            </p>
          </div>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#3FB24A] border-b-2 border-[#3FB24A] inline-block pb-1">
            Follow Us
          </h3>
          <div className="flex space-x-4">
            {[
              { icon: <FaFacebookF />, link: "https://www.facebook.com/people/Prasun-Multiservices/100093558112563/?rdid=CUxbZnlSUfn7BXMc&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1ES4inFdw6%2F" },
              { icon: <FaYoutube />, link: "https://www.youtube.com/@prasunmultiservices" },
              { icon: <FaInstagram />, link: "#" },
              { icon: <FaLinkedinIn />, link: "#" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.link}
                className="p-3 bg-[#E02727] rounded-full hover:bg-[#3FB24A] transition-all duration-300 text-white shadow-md hover:shadow-lg transform hover:scale-110"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-white/20 pt-4 text-center text-sm text-gray-300">
        © {new Date().getFullYear()} Prasun Multiservices All rights reserved. / Design and developed by Prasun Technologies. 
      </div>
    </footer>
  );
};
