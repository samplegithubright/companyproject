import React, { useRef, useEffect, useState } from "react";

export default function HorizontalSlider() {
  const sliderRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  const items = [
    {
      id: 1,
      title: "Nature View",
      desc: "Relaxing nature scenery with calming visuals.",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    },
    {
      id: 2,
      title: "Ocean Waves",
      desc: "Experience the peaceful ocean waves.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
      id: 3,
      title: "City Life",
      desc: "Fast-paced urban lifestyle moments.",
      image: "https://images.unsplash.com/photo-1494526585095-c41746248156",
    },
    {
      id: 4,
      title: "Mountains",
      desc: "Beautiful mountain landscapes.",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
    {
      id: 5,
      title: "Wildlife",
      desc: "Explore wildlife in natural habitat.",
      image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2",
    },
  ];

  // Auto scroll
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let animationFrame;

    const autoScroll = () => {
      if (!isHovering) {
        slider.scrollLeft += 0.5;
        if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
          slider.scrollLeft = 0;
        }
      }
      animationFrame = requestAnimationFrame(autoScroll);
    };

    autoScroll();

    return () => cancelAnimationFrame(animationFrame);
  }, [isHovering]);

  return (
    <div className="w-full bg-black text-white py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-3">
          Portfolio Showcase
        </h2>

        <p className="text-center text-gray-400 text-sm sm:text-base max-w-xl mx-auto mb-6 sm:mb-8">
          Hover or touch images to explore smooth movement effect.
        </p>

        {/* Slider */}
        <div className="overflow-hidden">
          <div
            ref={sliderRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth"
          >
            {items.map((item) => (
              <div
                key={item.id}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className="group shrink-0 
                
                w-[85%]       /* mobile */
                sm:w-[60%]    /* small tablets */
                md:w-[45%]    /* tablets */
                lg:w-[32%]    /* desktop */
                
                bg-gray-900 rounded-2xl overflow-hidden shadow-lg"
              >
                {/* Image */}
                <div className="h-48 sm:h-56 md:h-64 lg:h-72 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="
                      w-full h-[130%] object-cover 
                      transition-all duration-700 ease-in-out
                      
                      group-hover:-translate-y-16 group-hover:scale-105
                      
                      /* Mobile touch effect */
                      active:-translate-y-10
                    "
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition duration-500"></div>
                </div>

                {/* Content */}
                <div className="p-3 sm:p-4 text-center">
                  <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Hint */}
        <p className="text-xs sm:text-sm text-gray-400 mt-4 sm:mt-6 text-center md:hidden">
          Swipe to scroll →
        </p>
      </div>
    </div>
  );
}