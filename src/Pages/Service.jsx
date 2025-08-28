import React, { useState } from "react";
import {
  FaBolt,
  FaShieldAlt,
  FaTools,
  FaSolarPanel,
  FaWater,
  FaWind,
  FaCode,
  FaLaptopCode,
  FaShoppingCart,
  FaCloud,
  FaServer,
  FaDatabase,
  FaMobileAlt,
  FaAndroid,
  FaVideo,
  FaSearch,
  FaProjectDiagram,
  FaUsersCog,
} from "react-icons/fa";

export const Service = () => {
  const [selectedService, setSelectedService] = useState(null);

  // 🔹 Main Services
  const mainServices = [
    {
      icon: FaShieldAlt,
      img: "/img3.jpg",
      title: "Electrical Earthing",
      desc: (
        <ul className="list-disc list-inside space-y-1 text-gray-700">
          <li>⚡ Ensures safe flow of fault currents, lightning & noise to ground.</li>
          <li>🛡️ Protects people and sensitive equipment.</li>
          <li>🌍 Creates a zero-potential surface around installations.</li>
          <li>🔧 Provides low-impedance path, improving power & electronics reliability.</li>
          <li>👷 Safely grounds non-current carrying parts for staff & public safety.</li>
          <li>📡 Electrode maintains continuous contact with the earth.</li>
        </ul>
      )
    },
    {
      icon: FaTools,
      img: "/img6.jpg",
      title: "GI Earthing Electrode (SIP/PIP)",
      desc: (
        <ul className="list-disc list-inside space-y-1">
          <li>⚡ Strip-in-Pipe & Pipe-in-Pipe design with hot-dip galvanizing (80–100 microns).</li>
          <li>🛡️ Non-corrosive compound ensures long life & safe fault current dissipation.</li>
          <li>📏 Available in 1m, 2m, 3m & 6m lengths as per IS 3043:1987.</li>
          <li>🌱 Effective in soil pH 5.0–8.0 with low maintenance needs.</li>
          <li>⚒️ Easy & quick installation using chemical booster bags.</li>
        </ul>
      )
    },
    {
      icon: FaBolt,
      img: "/img11.jpg",
      title: "Copper bonded and pure copper Earthing electrode",
      desc: (
        <ul className="list-disc list-inside space-y-1">
          <li> High-quality electrodes complying with toughest grounding regulations.</li>
          <li> Copper bonded to low-carbon, high-tensile steel core (99.9% purity).</li>
          <li> Copper layer thickness: 0.1 – 0.25 mm (100–250 microns).</li>
          <li> Excellent strength (up to 600 N/mm²) & long service life.</li>
          <li> Resistant to oxidation & corrosion → ensures durability.</li>
          <li> Low maintenance, fast fault current dissipation & easy installation.</li>
          <li>Works well in soil with pH 5.0 – 8.0.</li>
        </ul>
      )
    },
    {
      icon: FaTools,
      img: "/img12.jpg",
      title: "Earthing Chamber Cover (Round)",
      desc: (
        <ul className="list-disc list-inside space-y-1">
          <li>🌍 Environment-friendly, rust-proof, heavy-duty weatherproof polypropylene earth pit chamber.</li>
          <li>📏 Dimensions (Round): Top Dia 254 mm, Bottom Dia 330 mm, Height 260 mm.</li>
          <li>🏗️ Factory-built long holes for easy strip/wire access on four sides.</li>
          <li>🛡️ Made from heavy-duty polyethylene → ensures extra durability & long life.</li>
        </ul>
      ),
    },
    {
          icon: FaShieldAlt, 
          img: "/img21.jpg",
          title: "Earthing Strips",
          desc: (
            <ul className="list-disc list-inside space-y-1">
              <li>⚡ Diverts fault current safely to ground, protecting equipment.</li>
              <li>🔗 Made of superior copper, aluminum, or galvanized iron (GI).</li>
              <li>📏 Flexibility: Thickness 3–6 mm, width 15–100 mm → suitable for varied applications.</li>
              <li>🛡️ Resistant to corrosion & ensures reliable fault current dissipation.</li>
              <li>🌍 Copper strips: excellent conductivity & long service life.</li>
              <li>🧲 GI strips: cost-effective, durable, and compliant with ISI standards.</li>
              <li>🔧 Galvanized coating: min. 80 microns, width 25–75 mm, thickness 3–12 mm.</li>
              <li>✅ Low maintenance, long-lasting & suitable for all soil conditions.</li>
            </ul>
          ),
        },
        {
      icon: FaTools, 
      img: "/img17.jpg",
      title: "Backfill Chemical Compound",
      desc: (
        <ul className="list-disc list-inside space-y-1">
          <li>⚡ Ensures low resistance connection between electrode & soil.</li>
          <li>🧪 Made of graphite + natural earth minerals → highly conductive & non-corrosive.</li>
          <li>💧 Hygroscopic: retains moisture for long time, ensuring stable resistance.</li>
          <li>🌍 Environment friendly, suitable for varied soil conditions.</li>
          <li>✅ Prevents corrosion, increases electrode life.</li>
          <li>🔗 Compatible with copper, GI, MS & stainless steel grounding systems.</li>
          <li>🚫 Does not contain hazardous chemicals, will not leach into soil.</li>
          <li>🔋 No need of recharging, maintenance-free grounding solution.</li>
          <li>🛡️ Stable performance even in dry conditions.</li>
          <li>📦 Available in 15 kg, 25 kg & 50 kg bags.</li>
        </ul>
      ),
    },
    {
      icon: FaShieldAlt, 
      img: "/img14.jpg",
      title: "Earthing Chamber Cover (Square)",
      desc: (
        <ul className="list-disc list-inside space-y-1">
          <li>🌍 Environment-friendly, rust-proof, heavy-duty weatherproof polypropylene earth pit chamber.</li>
          <li>📏 Dimensions (Square): Length 320 mm, Width 320 mm, Height 260 mm.</li>
          <li>🏗️ Factory-built long holes for easy strip/wire access on four sides.</li>
          <li>🛡️ Made from heavy-duty polyethylene → ensures extra durability & long life.</li>
          <li>✅ Resistant to corrosion, chemicals, and environmental wear.</li>
          <li>🌱 Green Top Cap blends with outdoor surroundings.</li>
          <li>🔧 Rod placement ensures centrally positioned earth rod for easy clamping.</li>
          <li>🔩 Stainless steel rustproof screws prevent loss during installation.</li>
          <li>⚡ Optional Earth Bar allows multiple earth connections in the pit.</li>
        </ul>
      ),
    },
    {
      icon: FaBolt, // lightning साठी icon
      img: "/img16.jpg",
      title: "Lightning Protection System",
      desc: (
        <ul className="list-disc list-inside space-y-1">
          <li>⚡ Provides a low-resistance path for lightning strikes to safely discharge energy into the ground.</li>
          <li>🔹 Two types of systems available:</li>
          <ul className="list-disc list-inside ml-6">
            <li>🟣 <b>Active / ESE Lightning Protection</b> → Protection radius up to 107 meters.</li>
            <li>🔵 <b>Passive / Conventional Lightning Protection</b> → Protection radius up to 10 meters.</li>
          </ul>
          <li>🌩️ Active ESE systems ensure wide coverage area compared to traditional rods.</li>
          <li>📏 Conventional protection creates small overlapping zones (10m radius each).</li>
          <li>🛡️ ESE Arresters provide extended range of safety for large buildings & open areas.</li>
          <li>✅ Prevents dangerous surges by dispersing energy quickly into earth.</li>
          <li>🌍 Ideal for residential, commercial & industrial installations.</li>
        </ul>
      ),
    }


  ];

  // 🔹 Other Services
  const otherServices = [
   {
     icon: FaTools,
     img: "/img23.jpg",
     title: "Boring Services",
     desc: (
       <ul className="list-disc list-inside space-y-1">
         <li>🚜 Self-owned boring vehicles for electrode installation work.</li>
         <li>🦺 All labours equipped with complete safety kits.</li>
         <li>📏 Capable of drilling holes of different sizes as per requirement.</li>
         <li>⚡ Ensures fast & reliable installation of chemical earthing systems.</li>
         <li>🏗️ Additional boring services available for pole foundation work.</li>
         <li>✅ Durable, efficient, and cost-effective solutions for site projects.</li>
       </ul>
     ),
   },
   {
     icon: FaTools,
     img: "/img19.jpg",
     title: "Instant Water Mini Geyser",
     desc: (
       <ul className="list-disc list-inside space-y-1">
         <li>🔥 Hot water in 10 seconds.</li>
         <li>⚡ Electricity consumption: ~3 units in 1 hr.</li>
         <li>💧 50 to 60 liters of hot water in 1 unit.</li>
         <li>🛡️ Shock & corrosion proof, maintenance-free.</li>
         <li>🔧 No additional fitting required.</li>
         <li>📦 2 year replacement warranty.</li>
         <li>⚙️ Lightweight & compact size.</li>
         <li>🚨 Auto cut-off for safety.</li>
         <li>✅ Suitable for all types of water.</li>
         <li>🏠 Use in kitchen, bathroom, salon, hotel, lawn, beauty parlour.</li>
         <li>💲 Cheaper compared to other geysers.</li>
         <li>🌱 Electricity saving of 5% to 15%.</li>
       </ul>
     ),
   },
   {
     icon: FaBolt,
     img: "/img18.jpg",
     title: "Power Saver",
     desc: (
       <ul className="list-disc list-inside space-y-1">
         <li>⚡ Prevents sudden power surges & reduces risk of appliance damage.</li>
         <li>🔌 Improves power factor & reduces energy wastage.</li>
         <li>🔥 No heating effect, completely safe to use.</li>
         <li>🛡️ High-quality fireproof material.</li>
         <li>🌱 Saves 10% to 25% electricity.</li>
         <li>🔧 Maintenance-free device.</li>
         <li>📥 Easy plug-and-play installation.</li>
         <li>🚸 Keep away from children for safety.</li>
         <li>✅ Always switch off when not in use.</li>
       </ul>
     ),
   },
   {
     icon: FaTools,
     img: "/img20.jpg",
     title: "Solar Water Heating Systems",
     desc: (
       <ul className="list-disc list-inside space-y-1">
         <li>☀️ Uses solar energy to heat water for homes & industries.</li>
         <li>🏠 Ideal for bathing, cleaning, and domestic hot water needs.</li>
         <li>🏭 Suitable for industrial processes & pool heating.</li>
         <li>🛢️ Includes solar collectors, storage tank, heat transfer fluid, backup heater & controls.</li>
         <li>💧 Provides hot water at 60°C–80°C.</li>
         <li>🔋 Saves 1500 units of electricity annually (100L capacity).</li>
         <li>🌍 Environmental benefit: reduces ~1.5 tons of CO₂ per year.</li>
         <li>📏 Available in 100–150 LPD (domestic) & larger sizes (industrial).</li>
         <li>💲 Reliable, cost-effective & reduces utility bills.</li>
       </ul>
     ),
   },
       {
         icon: FaWind,
         img: "/img24.jpg",
         title: "AIR Cooler",
         desc: "Efficient cooling solutions for comfort in hot climates."
       }
  ];

  // 🔹 IT & Software Services
  const itServices = [
    { icon: FaCode, title: "Web Development" },
    { icon: FaLaptopCode, title: "Software Development" },
    { icon: FaShoppingCart, title: "Ecommerce Development" },
    { icon: FaCloud, title: "Cloud Solution" },
    { icon: FaServer, title: "IT Support" },
    { icon: FaDatabase, title: "Data Solutions" },
    { icon: FaMobileAlt, title: "Application Development" },
    { icon: FaAndroid, title: "Android Development" },
    { icon: FaVideo, title: "Video Editing" },
    { icon: FaSearch, title: "SEO Management" },
    { icon: FaCloud, title: "Cloud Services" },
    { icon: FaProjectDiagram, title: "ERP Solution" },
    { icon: FaUsersCog, title: "CRM Management" },
  ];

  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#662D91] to-[#7b3db2] text-white pt-40 pb-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Services</h1>
          <p className="text-lg opacity-90">
            Comprehensive solutions for electrical, industrial, and IT needs.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="bg-[#F5F5F5] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#662D91] text-center mb-12">
            Main Services
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {mainServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all text-center overflow-hidden"
              >
                <img src={service.img} alt={service.title} className="w-full h-60 object-fill" />
                <div className="p-6">
                  <div className="text-4xl text-[#3FB24A] mb-4">
                    {React.createElement(service.icon)}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <button
                    onClick={() => setSelectedService(service)}
                    className="bg-[#E02727] hover:bg-[#3FB24A] text-white px-4 py-2 rounded-full transition-all duration-300"
                  >
                    Know More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#662D91] text-center mb-12">
            Other Services
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {otherServices.map((service, index) => (
              <div
                key={index}
                className="bg-[#F5F5F5] rounded-lg shadow-md hover:shadow-xl transition-all text-center overflow-hidden"
              >
                <img src={service.img} alt={service.title} className="w-full h-60 object-fill" />
                <div className="p-6">
                  <div className="text-4xl text-[#E02727] mb-4">
                    {React.createElement(service.icon)}
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
                  <button
                    onClick={() => setSelectedService(service)}
                    className="bg-[#E02727] hover:bg-[#3FB24A] text-white px-4 py-2 rounded-full transition-all duration-300"
                  >
                    Know More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IT & Software Services */}
      <section className="bg-[#F5F5F5] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#662D91] text-center mb-12">
            IT & Software Services
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {itServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all text-center p-6"
              >
                <div className="text-4xl text-[#E02727] mb-4">
                  {React.createElement(service.icon)}
                </div>
                <h3 className="text-lg font-semibold">{service.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#3FB24A] text-white py-16 text-center">
        <h3 className="text-2xl font-bold mb-6">
          Need a Customized Solution for Your Project?
        </h3>
        <p className="max-w-3xl mx-auto mb-8">
          Our team of experts is ready to help you with tailored electrical, industrial & IT solutions to fit your specific requirements.
        </p>
        <a
          href="/contact"
          className="bg-[#E02727] hover:bg-white hover:text-[#E02727] px-8 py-3 rounded-full font-semibold transition-all duration-300 inline-block"
        >
          Contact Us
        </a>
      </section>

      {/* Modal Popup */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full p-6 relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-2xl"
              onClick={() => setSelectedService(null)}
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold mb-3 text-[#662D91]">
              {selectedService.title}
            </h2>
            <p className="text-gray-700">{selectedService.desc}</p>
          </div>
        </div>
      )}
    </div>
  );
};
