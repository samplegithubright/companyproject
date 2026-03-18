import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const reviews = [
  {
    id: 1,
    name: "Amit Sharma",
    rating: 5,
    review: "Amazing service! Highly recommended. The team was very professional and quick.",
    image: "https://i.pravatar.cc/100?img=1",
  },
  {
    id: 2,
    name: "Priya Verma",
    rating: 4,
    review: "Great experience overall. Will definitely come back again!",
    image: "https://i.pravatar.cc/100?img=2",
  },
  {
    id: 3,
    name: "Rahul Mehta",
    rating: 5,
    review: "Top-notch quality and excellent customer support!",
    image: "https://i.pravatar.cc/100?img=3",
  },
  {
    id: 4,
    name: "Sneha Kapoor",
    rating: 5,
    review: "Loved it! Smooth process and great results.",
    image: "https://i.pravatar.cc/100?img=4",
  },
];

export default function GoogleReviews() {
  return (
    <div className="w-full py-16 bg-linear-to-br from-[#0a1f44] to-[#020617] text-center">

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-white">
        Google Reviews
      </h2>

      {/* Subheading */}
      <p className="text-gray-300 mt-3 mb-10 max-w-xl mx-auto text-sm md:text-base">
        See what our customers are saying about us. Real experiences, real feedback.
      </p>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={1.2}
        centeredSlides={true}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: { slidesPerView: 1.5 },
          768: { slidesPerView: 2.2 },
          1024: { slidesPerView: 3 },
        }}
        className="px-4"
      >
        {reviews.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 text-left shadow-lg hover:scale-105 transition duration-300">

              {/* User */}
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full border border-white/30"
                />
                <div>
                  <h4 className="text-white font-semibold">
                    {item.name}
                  </h4>

                  {/* Stars */}
                  <div className="flex text-yellow-400 text-sm">
                    {"★".repeat(item.rating)}
                    {"☆".repeat(5 - item.rating)}
                  </div>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-gray-200 text-sm leading-relaxed">
                "{item.review}"
              </p>

              {/* Google Badge */}
              <div className="mt-4 text-xs text-gray-400">
                Posted on Google
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}