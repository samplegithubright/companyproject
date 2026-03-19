import React from "react";

const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1516117172878-fd2c41f4a759",
  "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1495567720989-cebdbdd97913",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1516117172878-fd2c41f4a759",
  "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1495567720989-cebdbdd97913",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1516117172878-fd2c41f4a759",
  "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1495567720989-cebdbdd97913",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
];

const MovingImageCards = () => {
  return (
    <div className="w-full min-h-screen bg-[#0a1f44] py-10 px-4 pt-24">
      
      {/* 🔥 Heading Section */}
      <div className="text-center mb-10 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
          Our <span className="text-[#d7ac38]">Gallery</span>
        </h1>
        <p className="text-gray-300 mt-3 text-sm sm:text-base">
          Explore our latest work and creative designs crafted with precision and innovation.
        </p>

        {/* Golden underline */}
        <div className="w-20 h-1 bg-[#d7ac38] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* 📸 Grid Layout */}
      <div
        className="
          grid gap-5 sm:gap-6 md:gap-7
          grid-cols-1 
          sm:grid-cols-2 
          md:grid-cols-3 
          lg:grid-cols-4
        "
      >
        {images.map((img, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-2xl shadow-lg 
            h-52 sm:h-56 md:h-60 group border border-[#d7ac38]"
          >
            {/* Moving Image */}
            <img
              src={`${img}?auto=format&fit=crop&w=800&q=80`}
              alt="card"
              className="absolute w-full h-[150%] object-cover image-move"
            />

            {/* Golden Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-[#0a1f44]/90 via-[#0a1f44]/40 to-transparent"></div>

            {/* Golden Strip */}
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-[#d7ac38] to-[#d5ac73]"></div>

            {/* Content */}
            <div className="absolute bottom-4 left-4 text-[#d7ac38]">
              <h2 className="text-sm sm:text-base md:text-lg font-semibold">
                Image {index + 1}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default MovingImageCards;
