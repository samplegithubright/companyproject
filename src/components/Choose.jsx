import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const features = [
  {
    title: "High Quality Services",
    description: "We deliver top-notch solutions tailored to your needs with attention to detail.",
  },
  {
    title: "Experienced Team",
    description: "Our professionals bring years of industry experience and expertise.",
  },
  {
    title: "Customer Focused",
    description: "We prioritize client satisfaction and build long-term relationships.",
  },
  {
    title: "Affordable Pricing",
    description: "Get premium services at competitive and transparent pricing.",
  },
  {
    title: "Fast Delivery",
    description: "We ensure timely delivery without compromising quality.",
  },
  {
    title: "24/7 Support",
    description: "Our team is always available to assist you whenever needed.",
  },
];

export default function WhyChooseUs() {
  return (
    <div className="w-full overflow-x-hidden bg-[#0a1f44] pt-12 pb-12 px-4 sm:px-6 lg:px-12">
      {/* Golden Top Strip */}
      <div className="w-full h-1 bg-linear-to-r from-[#d7ac38] to-[#d5ac73] mb-8"></div>

      <div className="max-w-7xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-white"
        >
          Why Choose Us
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-gray-300 text-base sm:text-lg max-w-2xl mx-auto"
        >
          We are committed to delivering excellence and creating value for our customers through innovation, reliability, and trust.
        </motion.p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white/95 backdrop-blur rounded-2xl shadow-lg p-6 hover:shadow-2xl transition border-t-4 border-[#d7ac38]"
          >
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-[#d7ac38] shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-[#0a1f44]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="px-6 py-3 rounded-2xl bg-[#d7ac38] text-[#0a1f44] text-sm sm:text-base font-semibold hover:opacity-90 transition"
        >
          Get Started
        </motion.button>
      </div>

      {/* Golden Bottom Strip */}
      <div className="w-full h-1 bg-linear-to-r from-[#d7ac38] to-[#d5ac73] mt-10"></div>
    </div>
  );
}
