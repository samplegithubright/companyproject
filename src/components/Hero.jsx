import React from "react";

const HeroVideo = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-white pt-20">

      {/* Background Video (Fix #1) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover brightness-50"
      >
        <source src="/video/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Optional Overlay (lighter now) */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative text-center px-6 z-10">

        {/* Strong Heading */}
        <h1 className="text-5xl font-extrabold mb-6 text-white">
          Struggling to grow your <br /> Business online?
        </h1>

        {/* Clear Paragraph */}
        <p className="text-lg mb-6 text-white/90 max-w-2xl mx-auto">
          At Royalfinity Technologies, we make digital growth simple. From building websites to
          running ads and managing your brand, we handle it all — so you can focus on growing
          your business
        </p>

        {/* Button */}
        <button className="bg-[#d7ac38] text-black px-6 py-3 rounded-lg font-semibold">
          Get Started
        </button>

      </div>
    </section>
  );
};

export default HeroVideo;