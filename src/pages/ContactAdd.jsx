import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-[#0a1f44] text-white py-16 px-6 md:px-16 pt-20">
      
      {/* Heading */}
     {/* Heading */}
<div className="text-center mb-14 px-2">
  
  {/* Small Tag */}
  <p className="text-[#d7ac38] text-xs sm:text-sm tracking-[4px] mb-3 uppercase">
    Get In Touch
  </p>

  {/* Main Heading */}
  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wide leading-tight">
    <span className="bg-linear-to-r from-[#d7ac38] via-[#f5d06f] to-[#d7ac38] bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(215,172,56,0.6)]">
      CONTACT US
    </span>
  </h2>

  {/* Animated Line */}
  <div className="flex justify-center mt-5">
    <div className="relative w-24 sm:w-32 h-0.75 bg-[#d7ac38]/30 rounded-full overflow-hidden">
      <div className="absolute top-0 left-0 h-full w-1/2 bg-[#d7ac38] animate-[slide_2s_linear_infinite]"></div>
    </div>
  </div>

  {/* Subtitle */}
  <p className="text-gray-300 mt-5 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed">
    Let’s connect and build something amazing together.  
    We’re just one message away 🚀
  </p>
</div>

      <div className="grid md:grid-cols-2 gap-12">
        
        {/* LEFT SIDE */}
        <div className="space-y-10">
          
          {/* Location */}
          <div className="flex items-start gap-4 group">
            <div className="bg-[#d7ac38]/10 p-3 rounded-full group-hover:bg-[#d7ac38] transition">
              <MapPin className="text-[#d7ac38] group-hover:text-[#0a1f44]" />
            </div>
            <div>
              <h3 className="text-lg font-semibold tracking-widest text-[#d7ac38]">
                LOCATION
              </h3>
              <p className="text-gray-300">
                Gurugram, Haryana, India
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start gap-4 group">
            <div className="bg-[#d7ac38]/10 p-3 rounded-full group-hover:bg-[#d7ac38] transition">
              <Phone className="text-[#d7ac38] group-hover:text-[#0a1f44]" />
            </div>
            <div>
              <h3 className="text-lg font-semibold tracking-widest text-[#d7ac38]">
                PHONE
              </h3>
              <p className="text-gray-300">+91 98765 43210</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4 group">
            <div className="bg-[#d7ac38]/10 p-3 rounded-full group-hover:bg-[#d7ac38] transition">
              <Mail className="text-[#d7ac38] group-hover:text-[#0a1f44]" />
            </div>
            <div>
              <h3 className="text-lg font-semibold tracking-widest text-[#d7ac38]">
                EMAIL
              </h3>
              <p className="text-gray-300">info@example.com</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="bg-white/5 backdrop-blur-lg border border-[#d7ac38]/30 rounded-2xl p-6 md:p-8 shadow-lg">
          
          <form className="space-y-5">
            
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-transparent border border-gray-400/30 rounded-lg p-3 focus:outline-none focus:border-[#d7ac38] focus:ring-1 focus:ring-[#d7ac38]"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-transparent border border-gray-400/30 rounded-lg p-3 focus:outline-none focus:border-[#d7ac38] focus:ring-1 focus:ring-[#d7ac38]"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full bg-transparent border border-gray-400/30 rounded-lg p-3 focus:outline-none focus:border-[#d7ac38] focus:ring-1 focus:ring-[#d7ac38]"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-[#d7ac38] text-[#0a1f44] py-3 rounded-lg font-semibold tracking-wide hover:bg-[#d5ac73] transition duration-300"
            >
              SEND MESSAGE
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}