import React from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  FaBolt,
  FaCogs,
  FaShieldAlt,
  FaThumbsUp,
  FaUsers,
  FaStar,
  FaLeaf,
  FaTools

} from "react-icons/fa";

export const Home = () => {
  const advantages = [
    { text: "Easy to Installation", icon: <FaTools /> },
    { text: "Longest Life Span", icon: <FaStar /> },
    { text: "Corrosion Resistive System", icon: <FaShieldAlt /> },
    { text: "High Lead Carrying Capacity", icon: <FaBolt /> },
    { text: "Low Resistivity", icon: <FaLeaf /> },
    { text: "Consistence Performance", icon: <FaCogs /> },
    { text: "Highly Reliable for Safety of Human Life", icon: <FaUsers /> },
    { text: "Least Fluctuation in Ohmic Value Maintenance", icon: <FaThumbsUp /> },
  ];

 const services = [
  { title: "GI Earthing Electrode and Installation" },
  { title: "Copper Bonded Earthing Electrode and Installation" },
  { title: "Pure Copper Earthing Electrode and Installation" },
  { title: "Supply of Earthing Strips" },
  { title: "Supply of Backfill Compound" },
  { title: "Supply of Earthing Chamber Cover" },
  { title: "Lightning Protection System and Installation" },
];

const otherServices = [
  { title: "Instant Geysers" },
  { title: "Power Saver" },
  { title: "Solar Water Heater" },
  { title: "Software Solution" },
  { title: "Web Development" },
  { title: "Software Development" },
  { title: "Ecommerce Development" },
  { title: "Cloud Solution" },
  { title: "IT Support" },
  { title: "Data Solutions" },
  { title: "Application Development" },
  { title: "Android Development" },
  { title: "Video Editing" },
  { title: "SEO Management" },
  { title: "Cloud Services" },
  { title: "ERP Solution" },
  { title: "CRM Management" },
];


  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#662D91] via-[#7b3db2] to-[#662D91] text-white pt-40 pb-16 md:pb-24  overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-10 md:gap-12 relative z-10">

          {/* Text Section */}
          <div className="w-full md:w-1/2 text-center md:text-left ">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-snug md:leading-tight mb-4 drop-shadow-lg ">
              Better Than The Best
            </h1>
            <p className="text-base sm:text-lg mb-6 opacity-90 leading-relaxed px-2 sm:px-0">
              Delivering{" "}
              <span className="text-[#3FB24A] font-semibold">quality manufacturing</span>,{" "}
              <span className="text-[#E02727] font-semibold">innovative solutions</span>, and{" "}
              <span className="text-yellow-300 font-semibold">after-sales excellence</span> for unmatched customer satisfaction.
            </p>
          

          </div>
          {/* Image Slider */}
          <div className="md:w-1/2 flex justify-center">
            <Slider
              dots={true}
              infinite={true}
              speed={800}
              slidesToShow={1}
              slidesToScroll={1}
              autoplay={true}
              autoplaySpeed={2500}
              arrows={true}
              className="w-full max-w-2xl"   // 🔥 max-w-md → max-w-2xl
>
              {["/img3.jpg", "/img4.jpg", "/img5.jpg"].map((src, index) => (
                <div key={index} className="px-2">
                  <img
                    src={src}
                    alt={`Prasun Multiservices ${index + 1}`}
                    className="rounded-2xl shadow-2xl border-4 border-white/20 transform hover:scale-105 transition-transform duration-500 w-full h-[350px] object-fill"
                  />
                </div>
              ))}
            </Slider>
          </div>


          {/* Decorative Background */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#3FB24A] opacity-20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#E02727] opacity-20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>
      {/* Introduction */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center md:items-start gap-10">

          {/* Image */}
          <div className="flex justify-center md:justify-start md:w-1/2">
            <img
              src="/img2.jpg"
              alt="Prasun Multiservices Products"
              className="max-w-md w-full rounded-2xl border-4 border-[#662D91]/20 shadow-lg shadow-[#662D91]/30 transform transition-all duration-500 hover:scale-105 hover:shadow-[#662D91]/50 opacity-0 animate-fadeIn"
            />
          </div>

          {/* Text */}
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-3xl font-bold text-[#662D91] mb-8">Introduction</h2>
            <p className="text-lg leading-relaxed mb-4">
              In the era of advanced electrical systems, upgrading to modern <strong className="text-[#E02727]">earthing technology</strong> is no longer optional – it’s essential. Traditional methods fail to keep up with the demands of modern equipment, leading to data loss, breakdowns, and safety risks.
            </p>
            <p className="text-lg leading-relaxed">
              Our advanced earthing system uses the innovative <strong className="text-[#3FB24A]">Moisture Booster</strong> to ensure long-term moisture retention, consistent performance, and zero maintenance — a true <em>total earthing solution</em>.
            </p>
          <Link
              to="/about"
              className="bg-[#E02727] hover:bg-[#3FB24A] px-6 mt-5 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg inline-block text-sm sm:text-base"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Animation */}
        <style jsx>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 1s ease-out forwards;
          }
        `}</style>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div className="p-8 rounded-lg shadow-md bg-white hover:shadow-xl transition-all text-center">
            <FaStar className="text-[#3FB24A] text-4xl mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-4">Vision</h3>
            <p>To improve ordinary things through extraordinary innovations and unmatched service quality.</p>
          </div>
          <div className="p-8 rounded-lg shadow-md bg-white hover:shadow-xl transition-all text-center">
            <FaBolt className="text-[#E02727] text-4xl mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-4">Mission</h3>
            <p>To deliver “Better than the Best” solutions with a focus on safety, reliability, and performance.</p>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#662D91] text-center mb-12">Our Services</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-[#F5F5F5] p-6 rounded-lg shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300">
                <h3 className="text-xl font-semibold text-[#3FB24A] mb-4">{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="bg-gradient-to-br from-[#fdf6ec] to-[#fffaf0] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#662D91] text-center mb-12">Other Services</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {otherServices.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 border-l-4 border-[#E02727]">
                <h3 className="text-xl font-semibold text-[#E02727] mb-4">{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#662D91] text-center mb-12">Advantages</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {advantages.map((item, index) => (
              <div key={index} className="bg-[#F5F5F5] p-5 rounded-lg shadow-md hover:shadow-xl transition-all flex flex-col items-center text-center">
                <div className="text-[#3FB24A] text-3xl mb-3">{item.icon}</div>
                <p className="font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#3FB24A] py-16 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose Prasun Multiservices?</h2>
        <p className="max-w-3xl mx-auto mb-8">
          Because we bring innovation, reliability, and performance together to give you the safest and most efficient earthing solutions.
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {["Expert Team", "Quality Products", "On-time Delivery", "24/7 Support"].map((point, idx) => (
            <div key={idx} className="bg-white text-[#3FB24A] font-semibold py-4 rounded-lg shadow-lg hover:scale-105 transition-all">
              {point}
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#E02727] text-white py-16 text-center">
        <h3 className="text-2xl font-bold mb-6">Ready to work with Prasun Multiservices?</h3>
        <Link
          to="/contact"
          className="bg-white text-[#E02727] hover:bg-[#3FB24A] hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 inline-block"
        >
          Contact Us
        </Link>
      </section>
    </div>
  );
};
