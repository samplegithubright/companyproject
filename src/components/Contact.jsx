export default function ContactPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/space.png')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Container */}
      <div className="relative z-10 max-w-6xl w-full grid lg:grid-cols-2 gap-12 px-8 py-16">

        {/* LEFT INFO */}
        <div className="text-white">

          <h1 className="text-5xl font-bold mb-6">
            Let's Work Together
          </h1>

          <p className="text-gray-300 mb-10">
            Have a project in mind? Fill the form and our team will get back
            to you within 24 hours.
          </p>

          <div className="space-y-4">

            <p className="text-lg">
              📍 123 Business Street, New York
            </p>

            <p className="text-lg">
              📞 +1 234 567 890
            </p>

            <p className="text-lg">
              ✉ info@yourcompany.com
            </p>

          </div>

        </div>

        {/* CONTACT FORM */}
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-10 rounded-3xl shadow-2xl">

          <h2 className="text-3xl font-semibold text-white mb-6">
            Send a Message
          </h2>

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-lg bg-white/20 border border-white/20 text-white placeholder-gray-300 focus:outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-lg bg-white/20 border border-white/20 text-white placeholder-gray-300 focus:outline-none"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full p-4 rounded-lg bg-white/20 border border-white/20 text-white placeholder-gray-300 focus:outline-none"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-4 rounded-lg bg-white/20 border border-white/20 text-white placeholder-gray-300 focus:outline-none"
            ></textarea>

            <button
              className="w-full bg-[#d7ac38] text-black py-4 rounded-lg font-semibold hover:scale-105 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </div>
  );
}