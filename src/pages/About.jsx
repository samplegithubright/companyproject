import React from "react";

const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          className="rounded-xl shadow-md"
          alt="team"
        />

        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            Modern Solutions for Your Business
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            We specialize in designing high-performance websites,
            scalable applications, and powerful digital platforms
            that help brands grow online.
          </p>

          <p className="mt-4 text-gray-600">
            Our team focuses on user experience, performance, and
            modern design to create solutions that deliver real results.
          </p>

          <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Read More
          </button>
        </div>

      </div>
    </section>
  );
};

export default About;