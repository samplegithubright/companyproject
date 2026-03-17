import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqData = [
  {
    question: "What services do you offer?",
    answer:
      "We provide web development, mobile app development, UI/UX design, and digital marketing services.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Project timelines depend on complexity, but most projects take between 2–8 weeks.",
  },
  {
    question: "Do you provide support after delivery?",
    answer:
      "Yes, we offer maintenance and support packages after project delivery.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "We use modern technologies like React, Node.js, Tailwind CSS, and more.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-[#0a1f44] py-14 px-4 sm:px-6 lg:px-20 text-white">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-10">
          <span className="text-[#d7ac38]">Frequently</span> Asked Questions
        </h2>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className={`rounded-xl border transition-all duration-300 ${
                  isOpen
                    ? "border-[#d7ac38] bg-[#112a5c]"
                    : "border-gray-700 bg-[#0f2550]"
                }`}
              >
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center p-4 sm:p-5 text-left group"
                >
                  <span className="text-base sm:text-lg font-medium group-hover:text-[#d7ac38] transition">
                    {item.question}
                  </span>

                  <ChevronDown
                    className={`w-5 h-5 text-[#d7ac38] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 sm:px-5 pb-4 text-gray-300 text-sm sm:text-base leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>

                {/* Golden strip (active) */}
                {isOpen && (
                  <div className="h-0.5 w-full bg-linear-to-r from-[#d7ac38] to-[#d5ac73]" />
                )}
              </div>
            );
          })}
        </div>

      </div>
      <div className="w-full h-1 bg-linear-to-r from-[#d7ac38] to-[#d5ac73] mt-10"></div>
    </section>
  );
}