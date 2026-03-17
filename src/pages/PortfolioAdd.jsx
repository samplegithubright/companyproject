import React from "react";

const works = [
  {
    title: "AI Solutions",
    description: "Building intelligent automation tools for modern businesses.",
    image: "/ai.jpeg",
    link: "https://example.com/ai-solutions",
  },
  {
    title: "Web Development",
    description: "Creating scalable and high-performance web applications.",
    image: "web.jpg",
    link: "https://example.com/web-development",
  },
  {
    title: "Mobile Apps",
    description: "Designing user-friendly mobile experiences.",
    image: "mobile.jpg",
    link: "https://example.com/mobile-apps",
  },
    {
    title: "AI Solutions",
    description: "Building intelligent automation tools for modern businesses.",
    image: "/ai.jpeg",
    link: "https://example.com/ai-solutions",
  },
  {
    title: "Web Development",
    description: "Creating scalable and high-performance web applications.",
    image: "web.jpg",
    link: "https://example.com/web-development",
  },
  {
    title: "Mobile Apps",
    description: "Designing user-friendly mobile experiences.",
    image: "mobile.jpg",
    link: "https://example.com/mobile-apps",
  },
    {
    title: "AI Solutions",
    description: "Building intelligent automation tools for modern businesses.",
    image: "/ai.jpeg",
    link: "https://example.com/ai-solutions",
  },
  {
    title: "Web Development",
    description: "Creating scalable and high-performance web applications.",
    image: "web.jpg",
    link: "https://example.com/web-development",
  },
  {
    title: "Mobile Apps",
    description: "Designing user-friendly mobile experiences.",
    image: "mobile.jpg",
    link: "https://example.com/mobile-apps",
  },
    {
    title: "AI Solutions",
    description: "Building intelligent automation tools for modern businesses.",
    image: "/ai.jpeg",
    link: "https://example.com/ai-solutions",
  },
  {
    title: "Web Development",
    description: "Creating scalable and high-performance web applications.",
    image: "web.jpg",
    link: "https://example.com/web-development",
  },
  {
    title: "Mobile Apps",
    description: "Designing user-friendly mobile experiences.",
    image: "mobile.jpg",
    link: "https://example.com/mobile-apps",
  },
];

export default function WorksPage() {
  return (
    <div className="bg-black text-white min-h-screen px-4 md:px-10 lg:px-20 py-10">
      <h1 className="text-3xl md:text-5xl font-bold mb-10">Our Works</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {works.map((work, index) => (
          <a
            key={index}
            href={work.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-zinc-900 rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition block"
          >
            <div className="overflow-hidden">
              <img
                src={work.image}
                alt={work.title}
                className="w-full h-56 object-cover group-hover:scale-110 transition duration-300"
              />
            </div>

            <div className="p-5">
              <h2 className="text-xl font-semibold mb-2">{work.title}</h2>
              <p className="text-gray-400 text-sm">{work.description}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-16 text-center">
        <button className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition">
          View More
        </button>
      </div>
    </div>
  );
}