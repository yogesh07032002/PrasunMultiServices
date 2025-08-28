// src/Pages/Contact.jsx

import { FaEnvelope, FaGlobe, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

import React from "react";

export const Contact = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#662D91] to-[#7b3db2] text-white pt-40 pb-20 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">
            Contact Us
          </h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            We’d love to hear from you — whether you have a question about services, pricing, or anything else.
          </p>
        </div>
        {/* Decorative Background Shape */}
        <div className="absolute top-0 left-0 w-40 h-40 bg-[#3FB24A] rounded-full opacity-20 blur-2xl"></div>
        <div className="absolute bottom-0 right-0 w-52 h-52 bg-[#E02727] rounded-full opacity-20 blur-2xl"></div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          
          {/* Contact Information */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300">
            <h2 className="text-3xl font-bold text-[#662D91] mb-6">
              Get in Touch
            </h2>
            <p className="mb-6 text-gray-700 leading-relaxed">
              Reach out to us via phone, email, or visit us. Our team is ready to help you with your inquiries.
            </p>
            <ul className="space-y-5 text-gray-700">
              <li className="flex items-start group">
                <FaMapMarkerAlt className="text-[#3FB24A] text-xl mt-1 mr-3 group-hover:scale-110 transition-transform" />
                Phulenagar Gat No. 327, Pune Solapur Road, Loni Kalbhor, Pune 412201, Maharashtra
              </li>
              <li className="flex items-start group">
                <FaPhoneAlt className="text-[#3FB24A] text-xl mt-1 mr-3 group-hover:scale-110 transition-transform" />
                9420415864 / 7020735788 / 9175820129 / 9175541480 / 9175541481 
              </li>
              <li className="flex items-start group">
                <FaEnvelope className="text-[#3FB24A] text-xl mt-1 mr-3 group-hover:scale-110 transition-transform" />
                <a href="mailto:prasunmultiservices@gmail.com" className="hover:text-[#E02727]">
                  prasunmultiservices@gmail.com
                </a>
              </li>
              <li className="flex items-start group">
                <FaGlobe className="text-[#3FB24A] text-xl mt-1 mr-3 group-hover:scale-110 transition-transform" />
                <a
                  href="http://www.prasunmultiservices.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E02727]"
                >
                  www.prasunmultiservices.org
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Form (Formspree Integrated) */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-[#3FB24A] mb-6">
              Send Us a Message
            </h2>
            <form
              action="https://formspree.io/f/xjkeklvl"
              method="POST"
              className="space-y-5"
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3FB24A] focus:ring-1 focus:ring-[#3FB24A] transition-all"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3FB24A] focus:ring-1 focus:ring-[#3FB24A] transition-all"
                required
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3FB24A] focus:ring-1 focus:ring-[#3FB24A] transition-all"
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3FB24A] focus:ring-1 focus:ring-[#3FB24A] transition-all"
                required
              ></textarea>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#E02727] to-[#c31e1e] hover:from-[#3FB24A] hover:to-[#2f8b37] text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-xl transition-all"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="w-full h-96 overflow-hidden rounded-t-2xl">
        <iframe
          title="Prasun Multiservices Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.238410728605!2d73.9963749746394!3d18.660381466216374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c3b423b6b2c5%3A0x9e3c2a6f4cb3dfd7!2sLoni%20Kalbhor%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1692172800000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
};
