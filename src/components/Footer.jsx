import { FaWhatsapp, FaLinkedin, FaFacebook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0a1f44] text-white">

      {/* TOP WAVE IMAGE */}
      <div className="w-full">
        <img
          src="/footer.png"
          alt="footer design"
          className="w-full object-cover"
        />
      </div>

      {/* FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <h2 className="text-xl font-bold text-[#d7ac38] mb-4">
              RoyalFinity Technology
            </h2>

            <p className="text-gray-300 text-sm">
              Empowering businesses with technology and <br />
              creativity. We don't just build solutions,we build trust 
              and long-term growth for every client.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg text-[#d7ac38] mb-4">Services</h3>

            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="hover:text-[#d7ac38]">Web Development</li>
              <li className="hover:text-[#d7ac38]">UI/UX Design</li>
              <li className="hover:text-[#d7ac38]">SEO</li>
              <li className="hover:text-[#d7ac38]">Digital Marketing</li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg text-[#d7ac38] mb-4">Quick Links</h3>

            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="hover:text-[#d7ac38]">Home</li>
              <li className="hover:text-[#d7ac38]">About</li>
              <li className="hover:text-[#d7ac38]">Services</li>
              <li className="hover:text-[#d7ac38]">Contact</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg text-[#d7ac38] mb-4">Connect</h3>

            <div className="flex gap-4">
              <FaWhatsapp className="text-2xl hover:text-[#d7ac38] cursor-pointer" />
              <FaLinkedin className="text-2xl hover:text-[#d7ac38] cursor-pointer" />
              <FaFacebook className="text-2xl hover:text-[#d7ac38] cursor-pointer" />
            </div>
          </div>

        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-gray-600 text-center py-5 text-gray-400 text-sm">
        © {new Date().getFullYear()} Creative Orion. All Rights Reserved.
      </div>

    </footer>
  );
}