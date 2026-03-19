import React from "react";

const benefits = [
  {
    title: "Faster Launch Times",
    desc: "Quick deployment so your business goes live faster.",
  },
  {
    title: "Improved Performance",
    desc: "Optimized for speed, SEO, and user experience.",
  },
  {
    title: "Better Security",
    desc: "We protect your website with modern security practices.",
  },
  {
    title: "SEO Friendly",
    desc: "Rank better with optimized structure and content.",
  },
  {
    title: "Improved Performance",
    desc: "Optimized for speed, SEO, and user experience.",
  },
  {
    title: "Better Security",
    desc: "We protect your website with modern security practices.",
  },
  {
    title: "SEO Friendly",
    desc: "Rank better with optimized structure and content.",
  },
];

const faqs = [
  {
    q: "What services do you offer?",
    a: "We offer web development, UI/UX design, SEO optimization, and digital consulting services tailored to your business needs.",
  },
  {
    q: "How long does it take to complete a project?",
    a: "Project timelines depend on complexity, but most projects are completed within 2–6 weeks.",
  },
  {
    q: "Do you provide custom solutions?",
    a: "Yes, all our services are customized based on your business goals and requirements.",
  },
  {
    q: "Will my website be mobile-friendly?",
    a: "Absolutely. We ensure all websites are fully responsive and optimized for mobile, tablet, and desktop devices.",
  },
  {
    q: "How can I contact you?",
    a: "You can reach out through our contact form or email us directly, and our team will get back to you shortly.",
  },
];
const services = [
  {
    title: "Web Design",
    desc: "Modern and responsive web design.",
    img: "/ai.jpeg",
  },
  {
    title: "Development",
    desc: "High-performance web applications.",
    img: "/space.png",
  },
  {
    title: "SEO Optimization",
    desc: "Improve your search rankings.",
    img: "/web.jpg",
  },
   {
    title: "Web Design",
    desc: "Modern and responsive web design.",
    img: "/ai.jpeg",
  },
  {
    title: "Development",
    desc: "High-performance web applications.",
    img: "/space.png",
  },
  {
    title: "SEO Optimization",
    desc: "Improve your search rankings.",
    img: "/web.jpg",
  },
];




const features = [
  {
    title: "WordPress Plugin Development",
    desc: "We create custom plugins to add powerful features tailored to your business.",
  },
  {
    title: "WordPress CMS Development",
    desc: "User-friendly CMS websites that are fast, secure, and easy to manage.",
  },
  {
    title: "User Testing and Feedback",
    desc: "We test everything before launch and refine based on your feedback.",
  },
  {
    title: "Launch and Deployment",
    desc: "Smooth deployment process with zero downtime and full support.",
  },
  {
    title: "Training and Support",
    desc: "We guide you to manage your website and provide ongoing support.",
  },
  {
    title: "Monitoring and Optimization",
    desc: "Continuous performance tracking and SEO improvements.",
  },
];



export default function ServicesPage() {
  return (
    <div className="w-full bg-[#0a1f44] text-white pt-20">


{/* PAGE HEADING */}
<section className="text-center px-6 md:px-12 pt-6 pb-10">
  
  <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
    Our <span className="text-[#d7ac38]">Services</span>
  </h1>

  <p className="text-gray-300 max-w-2xl mx-auto text-sm md:text-base">
    We offer a wide range of digital solutions including web development,
    UI/UX design, and business-focused services to help your brand grow.
  </p>

  {/* GOLD LINE */}
  <div className="w-20 h-1 bg-[#d7ac38] mx-auto mt-6 rounded-full"></div>

</section>
















      {/* HERO CARDS (SEPARATE) */}
     <section className="p-6 md:p-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {services.map((item, i) => (
    <div
  key={i}
  className="group rounded-2xl overflow-hidden shadow-xl bg-[#0a1f44] border border-[#d7ac38]/30 
             transform transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_0_30px_rgba(215,172,56,0.4)]"
>
     <img
  src={item.img}
  alt={item.title}
  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
/>
      <div className="p-5">
        <h2 className="text-xl font-bold mb-2 text-[#d7ac38] transition-all duration-300 group-hover:text-[#d5ac73]">
  {item.title}
</h2>

<p className="text-gray-300 transition-all duration-300 group-hover:text-white">
  {item.desc}
</p>
      </div>
    </div>
  ))}
</section>
      {/* BENEFITS WITH VERTICAL SLIDER */}
      <section className="flex flex-col md:flex-row gap-6 px-6 md:px-12 py-12">
        {/* LEFT CONTENT */}
       <div className="md:w-1/2 space-y-4">
  <div className="h-1 w-16 bg-[#d7ac38]"></div>

  <h2 className="text-3xl font-bold">
    Benefits of Our Services
  </h2>

  <p className="text-gray-300 leading-relaxed">
    Letting professionals handle your WordPress website design can help your business in many ways.
  </p>

  <div className="space-y-4 text-gray-300">
    <div>
      <h3 className="text-[#d7ac38] font-semibold">Expertise and Experience</h3>
      <p>We use our years of knowledge to build websites that perform.</p>
    </div>

    <div>
      <h3 className="text-[#d7ac38] font-semibold">Better Personalization</h3>
      <p>Designs tailored to your brand voice and goals.</p>
    </div>

    <div>
      <h3 className="text-[#d7ac38] font-semibold">Time & Cost Efficiency</h3>
      <p>Efficient processes that save time and reduce cost.</p>
    </div>
  </div>
</div>

        {/* RIGHT VERTICAL SLIDER */}
        <div className="md:w-1/2 h-100 overflow-y-auto space-y-6 pr-2 no-scrollbar">
          {benefits.map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-linear-to-r from-[#0a1f44] to-[#1a3a7a] border border-[#d7ac38]/40 shadow-xl"
            >
              <h3 className="text-xl font-semibold mb-2 text-[#d7ac38]">
                {item.title}
              </h3>
              <p className="text-gray-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>


<section className="relative py-16 px-6 md:px-12 bg-[#0a1f44] overflow-hidden">

  {/* GRID BACKGROUND */}
  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[40px_40px]"></div>

  {/* GRADIENT GLOW */}
  <div className="absolute top-0 left-0 w-full h-full bg-linear-to-r from-indigo-600/20 to-transparent"></div>

  {/* CONTENT */}
  <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

    {features.map((item, i) => (
      <div
        key={i}
        className="group border-b border-[#d7ac38]/30 pb-6 relative"
      >
        {/* ICON DOT */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-4 h-4 rounded-full bg-linear-to-r from-purple-500 to-cyan-400"></div>
          <h3 className="text-xl font-semibold text-white group-hover:text-[#d7ac38] transition">
            {item.title}
          </h3>
        </div>

        {/* DESCRIPTION */}
        <p className="text-gray-300 leading-relaxed">
          {item.desc}
        </p>

        {/* HOVER LINE */}
        <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d7ac38] transition-all duration-500 group-hover:w-full"></div>
      </div>
    ))}

  </div>
</section>





















      {/* FAQ BELOW BENEFITS */}
      <section className="p-6 md:p-12 bg-[#081a36]">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center text-[#d7ac38]">
          FAQs
        </h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="p-4 rounded-xl bg-[#0a1f44] border border-[#d7ac38]/30"
            >
              <summary className="font-semibold cursor-pointer text-white">
                {faq.q}
              </summary>
              <p className="mt-2 text-gray-300">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CONTACT WITH BG IMAGE + GLASS */}
      <section className="relative py-16 px-6 md:px-12">
        <img
          src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
          alt="contact"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#0a1f44]/80"></div>

        <div className="relative max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div className="backdrop-blur-lg bg-white/10 border border-[#d7ac38]/40 rounded-2xl p-8 shadow-2xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#d7ac38]">
              Contact Us
            </h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full p-3 rounded bg-white/80 text-black"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full p-3 rounded bg-white/80 text-black"
              />
              <textarea
                placeholder="Message"
                className="w-full p-3 rounded bg-white/80 text-black"
                rows="4"
              ></textarea>
              <button className="w-full bg-[#d7ac38] hover:bg-[#d5ac73] p-3 rounded text-black font-semibold">
                Send Message
              </button>
            </form>
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-4">
              Let's Build Something Great
            </h3>
            <p className="text-gray-300">
              Reach out to us and let's discuss how we can help your business
              grow with modern solutions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}