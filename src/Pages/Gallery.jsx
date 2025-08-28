import React, { useState } from "react";

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Gallery images (make sure they exist in /public folder or use actual URLs)
  const images = [
    "/img6.jpg",
    "/img7.jpg",
    "/img8.jpg",
    "/img9.jpg",
    "/img10.jpg",
    "/img11.jpg",
    "/img12.jpg",
    "/img13.jpg",
    "/img14.jpg",
    "/img15.jpg",
    "/img16.jpg",
    "/img17.jpg",
    "/img18.jpg",
    "/img19.jpg",
    "/img20.jpg",
    "/img22.jpg",

  ];

  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#662D91] to-[#7b3db2] text-white pt-40 pb-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Our Gallery
          </h1>
          <p className="text-lg opacity-90">
            A glimpse of our projects, services, and achievements.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {images.map((src, index) => (
              <div
                key={index}
                className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500"
                onClick={() => setSelectedImage(src)}
              >
                <img
                  src={src}
                  alt={`Gallery Image ${index + 1}`}
                  className="w-full max-w-[800px] h-[400px] object-fill transform group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-out rounded-2xl mx-auto"
                />


                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center items-center text-white text-lg font-semibold tracking-wide">
                  View Image
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 px-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full p-4">
            <button
              className="absolute top-3 right-3 text-white text-4xl font-bold hover:text-red-400 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              &times;
            </button>
            <img
              src={selectedImage}
              alt="Selected"
              className="w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};
