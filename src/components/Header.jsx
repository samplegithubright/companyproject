import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full backdrop-blur-lg bg-black/40 border-b border-white/10 text-white z-50 shadow-lg">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <span className="text-2xl font-bold text-[#d7ac38] transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_10px_#d7ac38]">
            RoyalFinity Technologies
          </span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex gap-8 font-medium text-white">
          <Link to="/" className="hover:text-[#d7ac38] transition duration-300">Home</Link>
          <Link to="/about" className="hover:text-[#d7ac38] transition duration-300">About</Link>
          <Link to="/services" className="hover:text-[#d7ac38] transition duration-300">Services</Link>
          <Link to="/portfolio" className="hover:text-[#d7ac38] transition duration-300">Portfolio</Link>
          <Link to="/contact" className="hover:text-[#d7ac38] transition duration-300">Contact</Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <button className="bg-[#d7ac38] text-black px-5 py-2 rounded-lg font-semibold hover:bg-[#d5ac73] transition">
            Get Quote
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28}/> : <Menu size={28}/>}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden backdrop-blur-lg bg-black/70 border-t border-white/10">
          <nav className="flex flex-col items-center py-6 gap-5 text-white">
            <Link to="/" className="hover:text-[#d7ac38]">Home</Link>
            <Link to="/about" className="hover:text-[#d7ac38]">About</Link>
            <Link to="/services" className="hover:text-[#d7ac38]">Services</Link>
            <Link to="/portfolio" className="hover:text-[#d7ac38]">Portfolio</Link>
            <Link to="/contact" className="hover:text-[#d7ac38]">Contact</Link>

            <button className="bg-[#d7ac38] text-black px-6 py-2 rounded-lg font-semibold">
              Get Quote
            </button>
          </nav>
        </div>
      )}

    </header>
  );
};

export default Header;