import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Autoplay, Keyboard } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";

const reels = [
  { id: 1, video: "https://www.w3schools.com/html/mov_bbb.mp4", title: "Reel 1", views: "1.2K" },
  { id: 2, video: "https://www.w3schools.com/html/movie.mp4", title: "Reel 2", views: "3.8K" },
  { id: 3, video: "https://www.w3schools.com/html/mov_bbb.mp4", title: "Reel 3", views: "980" },
  { id: 4, video: "https://www.w3schools.com/html/movie.mp4", title: "Reel 4", views: "5.1K" },
  { id: 5, video: "https://www.w3schools.com/html/movie.mp4", title: "Reel 5", views: "2.4K" },
  { id: 6, video: "https://www.w3schools.com/html/movie.mp4", title: "Reel 6", views: "7.3K" },
  { id: 7, video: "https://www.w3schools.com/html/movie.mp4", title: "Reel 7", views: "900" },
];

export default function ReelSlider() {
  return (
    <div className="w-full py-16 bg-[#0a1f44] text-center">

      {/* Heading */}
      <h2 className="text-[#d7ac38] text-3xl md:text-4xl font-bold tracking-wide">
        Instagram Reels
      </h2>

      {/* Sub Content */}
      <p className="text-gray-300 mt-3 mb-10 max-w-xl mx-auto text-sm md:text-base">
        Explore our latest reels showcasing moments, stories, and highlights.
        Stay inspired with fresh content updated regularly.
      </p>

      <Swiper
        slidesPerView={2.2}
        spaceBetween={16}
        freeMode={true}
        keyboard={{
          enabled: true,
          onlyInViewport: true,
        }}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          640: { slidesPerView: 2.5 },
          768: { slidesPerView: 3.5 },
          1024: { slidesPerView: 5 },
        }}
        modules={[FreeMode, Autoplay, Keyboard]}
        className="px-4"
      >
        {reels.map((reel) => (
          <SwiperSlide key={reel.id}>
            <div className="group relative rounded-2xl overflow-hidden bg-black border border-[#d7ac38]/30 hover:border-[#d7ac38] transition-all duration-300 hover:scale-105">
              
              {/* Video */}
              <video
                src={reel.video}
                className="w-full h-105 md:h-120 object-cover"
                loop
                muted
                playsInline
                preload="metadata"
                onMouseEnter={(e) => e.target.play()}
                onMouseLeave={(e) => {
                  e.target.pause();
                  e.target.currentTime = 0;
                }}
              />

              {/* Play Button */}
            {/* Play Button */}
<div className="absolute inset-0 flex items-center justify-center pointer-events-none">
  <div className="w-14 h-14 bg-black/60 rounded-full flex items-center justify-center 
                  transition-all duration-300 
                  group-hover:opacity-0 group-hover:scale-75">
    <svg
      className="w-6 h-6 text-white"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  </div>
</div>

              {/* Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-4 bg-linear-to-t from-black via-black/40 to-transparent">
                
                <p className="text-[#d7ac38] text-sm font-semibold tracking-wide">
                  {reel.title}
                </p>

                {/* Views */}
                <p className="text-gray-300 text-xs mt-1">
                  👁 {reel.views} views
                </p>

                
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}