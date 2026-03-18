import React, { useRef, useEffect, useState } from "react";

export default function HorizontalSlider() {
  const sliderRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  const items = [
    {
      id: 1,
      title: "Nature View",
      desc: "Relaxing nature scenery with calming visuals.",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
      id: 2,
      title: "Ocean Waves",
      desc: "Experience the peaceful ocean waves.",
      video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    {
      id: 3,
      title: "City Life",
      desc: "Fast-paced urban lifestyle moments.",
      video: "https://www.w3schools.com/html/movie.mp4",
    },
    {
      id: 4,
      title: "Mountains",
      desc: "Beautiful mountain landscapes.",
      video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    {
      id: 5,
      title: "Wildlife",
      desc: "Explore wildlife in natural habitat.",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
  ];

  // Auto scroll
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let animationFrame;

    const autoScroll = () => {
      if (!isHovering) {
        slider.scrollLeft += 0.5; // speed
        if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
          slider.scrollLeft = 0;
        }
      }
      animationFrame = requestAnimationFrame(autoScroll);
    };

    autoScroll();

    return () => cancelAnimationFrame(animationFrame);
  }, [isHovering]);

  const handleMouseEnter = (video) => {
    setIsHovering(true);
    video.play();
  };

  const handleMouseLeave = (video) => {
    setIsHovering(false);
    video.pause();
    video.currentTime = 0;
  };

  return (
    <div className="w-full bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-3">
          Portfolio Showcase
        </h2>

        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-8">
          Explore a collection of engaging videos across nature, city life, and
          more. Hover over any card to preview the video and enjoy a smooth
          scrolling experience.
        </p>

        <div className="overflow-hidden">
          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto no-scrollbar"
          >
            {items.map((item) => (
              <div
                key={item.id}
                className="shrink-0 w-[90%] sm:w-[48%] md:w-[32%] bg-gray-900 rounded-2xl overflow-hidden shadow-lg"
              >
                <video
                  src={item.video}
                  className="w-full h-55 sm:h-65 md:h-75 object-cover"
                  muted
                  loop
                  onMouseEnter={(e) => handleMouseEnter(e.target)}
                  onMouseLeave={(e) => handleMouseLeave(e.target)}
                />

                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-gray-400 mt-6 text-center md:hidden">
          Swipe to scroll →
        </p>
      </div>
    </div>
  );
}



