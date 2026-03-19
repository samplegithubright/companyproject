import React, { useState } from "react";
import { motion } from "framer-motion";

const stats = [
  { label: "Visitors", value: "50K+" },
  { label: "Clients", value: "1.2K+" },
  { label: "Websites Built", value: "800+" },
];

const features = [
  {
    title: "High Quality",
    desc: "We deliver top-notch solutions with modern technologies.",
  },
  {
    title: "Fast Delivery",
    desc: "Quick turnaround without compromising quality.",
  },
  {
    title: "24/7 Support",
    desc: "Always available to help you anytime.",
  },
];

const approach = [
  { title: "Discover", desc: "We understand your business goals and needs." },
  { title: "Design", desc: "Crafting user-friendly and modern UI/UX." },
  { title: "Develop", desc: "Building scalable and high-performance apps." },
  { title: "Deliver", desc: "Launch and continuous support." },
];

const faqs = [
  {
    q: "What services do you provide?",
    a: "We offer web development, UI/UX design, and digital solutions.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on complexity, but we ensure fast delivery.",
  },
  {
    q: "Do you provide support?",
    a: "Yes, we provide 24/7 support for all clients.",
  },
];

export default function AboutPage() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="min-h-screen text-white pt-18" style={{ backgroundColor: "#0a1f44" }}>
      {/* Golden Top Strip */}
      <div className="h-2 w-full" style={{ background: "linear-gradient(90deg, #d7ac38, #d5ac73)" }} />

      {/* About Section */}
      <section className="py-16 px-6 md:px-16 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4" style={{ color: "#d7ac38" }}>
          About Us
        </h1>
        <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-200">
          We are a passionate team dedicated to building modern, scalable, and user-friendly web solutions.
        </p>
      </section>

      {/* Mission */}
      <section className="py-16 px-6 md:px-16">
        <div className="max-w-4xl mx-auto text-center backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-8">
          <h2 className="text-2xl md:text-4xl font-semibold mb-4" style={{ color: "#d7ac38" }}>
            Our Mission
          </h2>
          <p className="text-gray-200">Empowering businesses with innovative digital solutions.</p>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 px-6 md:px-16 text-center">
        <h2 className="text-2xl md:text-4xl mb-6" style={{ color: "#d7ac38" }}>Watch Our Story</h2>
        <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/20 backdrop-blur-lg bg-white/10">
          <iframe
            className="w-full h-64 md:h-96"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Company Video"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 md:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {stats.map((item, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl">
              <h3 className="text-3xl font-bold" style={{ color: "#d7ac38" }}>{item.value}</h3>
              <p className="text-gray-200">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Images Section */}
      <section className="py-16 px-6 md:px-16">
        <h2 className="text-2xl md:text-4xl text-center mb-10" style={{ color: "#d7ac38" }}>Our Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
            "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
            "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
            "https://images.unsplash.com/photo-1508780709619-79562169bc64",
            "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
            "https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
          ].map((src, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-white/20 backdrop-blur-lg bg-white/10">
              <img
                src={src}
                alt="work"
                className="w-full h-48 md:h-56 object-cover hover:scale-110 transition duration-500"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 px-6 md:px-16">
        <h2 className="text-2xl md:text-4xl text-center mb-10" style={{ color: "#d7ac38" }}>Our Approach</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {approach.map((step, i) => (
            <div key={i} className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl text-center">
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-200">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-6 md:px-16">
        <h2 className="text-2xl md:text-4xl text-center mb-10" style={{ color: "#d7ac38" }}>FAQ</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((item, i) => (
            <div key={i} className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-xl p-4">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left font-semibold"
              >
                {item.q}
              </button>
              {openIndex === i && <p className="mt-2 text-gray-200">{item.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-4xl text-center mb-10" style={{ color: "#d7ac38" }}>Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div key={i} whileHover={{ y: -5 }} className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl">
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-200">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Strip */}
      <div className="h-2 w-full mt-10" style={{ background: "linear-gradient(90deg, #d7ac38, #d5ac73)" }} />
    </div>
  );
}
