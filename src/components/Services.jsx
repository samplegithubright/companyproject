import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/mousewheel";

const services = [
  {
    title: "Digital Marketing",
    tags: ["Motion graphics", "Creative campaigns", "Marketing support"],
    desc: "Mastering search engine optimization (SEO), pay-per-click (PPC) advertising, and email marketing.",
    video: "/video/hero-video.mp4",
  },
  {
    title: "Web Development",
    tags: ["React", "Next.js", "Scalable"],
    desc: "Modern responsive websites with fast performance and scalable architecture.",
    video: "/video/hero-video.mp4",
  },
  {
    title: "SEO Optimization",
    tags: ["On-page SEO", "Backlinks", "Analytics"],
    desc: "Improve ranking on Google and drive organic traffic.",
    video: "/video/hero-video.mp4",
  },
];

export default function ServicesSlider() {
  return (
    <section className="bg-black text-white py-20">

      {/* HEADING */}
      <div className="text-center mb-16 px-6">
        <h2 className="text-3xl md:text-5xl font-bold">
          Our <span className="text-[#d7ac38]">Services</span>
        </h2>

        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          We help brands grow with modern digital solutions including marketing,
          development and SEO optimization.
        </p>
      </div>

      {/* SLIDER */}
      <div className="max-w-7xl mx-auto px-6">

        <Swiper
          direction="vertical"
          slidesPerView={1}
          spaceBetween={80}
          mousewheel={{
            releaseOnEdges: true, // ⭐ prevents scroll lock
            sensitivity: 1,
          }}
          pagination={{ clickable: true }}
          modules={[Mousewheel, Pagination]}
          className="h-125 md:h-150"
        >
          {services.map((service, index) => (
            <SwiperSlide key={index}>

              <div className="grid md:grid-cols-2 gap-10 items-center
              rounded-[30px] md:rounded-[40px]
              p-6 md:p-12
              backdrop-blur-xl bg-white/10 border border-white/20
              shadow-[0_8px_40px_rgba(0,0,0,0.5)]">

                {/* TEXT */}
                <div>

                  <h3 className="text-3xl md:text-5xl font-semibold mb-6">
                    {service.title}
                  </h3>

                  <div className="flex flex-wrap gap-2 md:gap-3 mb-6">
                    {service.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 border border-white/30 rounded-full text-xs md:text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-300 mb-8 text-sm md:text-base max-w-lg">
                    {service.desc}
                  </p>

                  <button className="px-6 py-3 rounded-full border border-white/40
                  hover:bg-[#d7ac38] hover:text-black transition duration-300">
                    START A PROJECT →
                  </button>

                </div>

                {/* VIDEO */}
                <div className="rounded-2xl overflow-hidden">

                  <video
                    src={service.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-60 md:h-95 object-cover"
                  />

                </div>

              </div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}