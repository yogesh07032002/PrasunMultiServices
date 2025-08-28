import React from "react";
import { FaStar, FaBolt, FaHeart, FaUsers, FaCheckCircle, FaLightbulb, FaCogs } from "react-icons/fa";

export const About = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#662D91] to-[#7b3db2] text-white pt-40 pb-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About Us</h1>
          <p className="text-lg opacity-90">
            Better Than The Best – Our Journey & Values
          </p>
        </div>
      </section>

      {/* About Company */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-[#662D91] mb-6">
            About the Company
          </h2>
          <p className="text-lg leading-relaxed text-gray-700">
            Founded in <strong>January 2023</strong>, Prasun Multiservices is committed to delivering on-time, high-quality services to our customers.
            We specialize in manufacturing, marketing, and after-sales services for products such as Earthing Electrodes, Soil Resistivity Improvement Compounds,
            Earthing Pit Covers, Lightning Arresters, Power Savers, Electrical Geysers, and more.
          </p>
          <p className="text-lg leading-relaxed text-gray-700 mt-4">
            In addition to our core products, we offer <span className="text-[#3FB24A] font-semibold">custom software development</span> for residential, commercial, and industrial needs.
            Our team is dedicated to understanding client challenges and delivering innovative solutions that improve safety, efficiency, and productivity.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#662D91] text-center mb-12">Our Story</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { year: "2023", title: "Foundation", desc: "Prasun Multiservices was established with a mission to deliver quality electrical and industrial solutions." },
              { year: "2024", title: "Growth", desc: "Expanded product range and entered into software development services to meet diverse customer needs." },
              { year: "2025", title: "Innovation", desc: "Introduced advanced earthing solutions with cutting-edge technology ensuring higher safety and efficiency." },
            ].map((item, index) => (
              <div key={index} className="bg-[#F5F5F5] p-6 rounded-lg shadow-md hover:shadow-xl transition-all">
                <h3 className="text-[#E02727] font-bold text-xl mb-2">{item.year}</h3>
                <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-gradient-to-br from-[#fffaf0] to-[#fdf6ec]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow">
            <FaStar className="text-[#3FB24A] text-4xl mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-4">Vision</h3>
            <p className="text-gray-700">
              To improve ordinary things by extraordinary innovations and dedication.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow">
            <FaBolt className="text-[#E02727] text-4xl mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-4">Mission</h3>
            <p className="text-gray-700">
              To deliver “Better than the Best” solutions with a strong focus on safety, performance, and customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#662D91] text-center mb-12">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { icon: <FaHeart />, title: "Integrity", desc: "We operate with honesty and transparency in all our dealings." },
              { icon: <FaUsers />, title: "Customer Focus", desc: "We prioritize our customers’ needs and satisfaction." },
              { icon: <FaLightbulb />, title: "Innovation", desc: "We embrace change and encourage creativity in problem-solving." },
              { icon: <FaCogs />, title: "Excellence", desc: "We strive for excellence in product quality and service delivery." },
              { icon: <FaCheckCircle />, title: "Reliability", desc: "Our solutions are dependable and built for long-term performance." },
              { icon: <FaStar />, title: "Quality", desc: "We maintain the highest standards in every aspect of our work." },
            ].map((value, index) => (
              <div key={index} className="bg-[#F5F5F5] p-6 rounded-lg shadow-md hover:shadow-xl transition-all text-center">
                <div className="text-4xl text-[#3FB24A] mb-3">{value.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-700">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#3FB24A] py-16 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose Prasun Multiservices?</h2>
        <p className="max-w-3xl mx-auto mb-8">
          We combine technical expertise, innovative solutions, and customer-focused service to provide the most reliable and efficient earthing and electrical solutions.
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {["Expert Team", "Quality Products", "On-time Delivery", "24/7 Support"].map((point, idx) => (
            <div key={idx} className="bg-white text-[#3FB24A] font-semibold py-4 rounded-lg shadow-lg hover:scale-105 transition-all">
              {point}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
