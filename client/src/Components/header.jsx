import React from "react";
import { Link } from "react-router-dom";



const Header = () => {
  return (
    
    <nav className="w-full fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-xs text-white py-4 px-8 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-[#FFD700]">GrabNgo</Link>
      <div className="flex gap-x-10 text-lg hidden md:flex">
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); document.getElementById("home").scrollIntoView({ behavior: "smooth" }); }}
          className="hover:font-bold hover:text-[#FFD700] transition"
        >
          Home
        </a>
        <a
          href="#about"
          onClick={(e) => { e.preventDefault(); document.getElementById("about").scrollIntoView({ behavior: "smooth" }); }}
          className="hover:font-bold hover:text-[#FFD700] transition"
        >
          About
        </a>
        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
          className="hover:font-bold hover:text-[#FFD700] transition"
        >
          Contact
        </a>
        <Link to="/login" className="hover:font-bold hover:text-[#FFD700] transition">Login</Link>
        <Link to="/signup" className="hover:font-bold hover:text-[#FFD700] transition">Signup</Link>
        <Link to="/Adminlogin" className="hover:font-bold hover:text-[#FFD700] transition">AdminLogin</Link>
      </div>

      {/* Mobile Menu (Hamburger) */}
      <div className="md:hidden flex items-center">
        <button
          className="text-2xl"
          onClick={() => {
            document.getElementById("mobile-menu").classList.toggle("hidden");
          }}
        >
          &#9776; {/* Hamburger icon */}
        </button>
      </div>

      {/* Mobile Menu */}
      <div id="mobile-menu" className="hidden md:hidden absolute top-16 right-0 left-30 bg-[#714a148f] w-50 py-2 flex flex-col items-center space-y-2">
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); document.getElementById("home").scrollIntoView({ behavior: "smooth" }); }}
          className="text-lg text-white hover:font-bold hover:text-[#FFD700] transition"
        >
          Home
        </a>
        <a
          href="#about"
          onClick={(e) => { e.preventDefault(); document.getElementById("about").scrollIntoView({ behavior: "smooth" }); }}
          className="text-lg text-white hover:font-bold hover:text-[#FFD700] transition"
        >
          About
        </a>
        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
          className="text-lg text-white hover:font-bold hover:text-[#FFD700] transition"
        >
          Contact
        </a>
        <Link to="/login" className="text-lg text-white hover:font-bold hover:text-[#FFD700] transition">Login</Link>
        <Link to="/signup" className="text-lg text-white hover:font-bold hover:text-[#FFD700] transition">Signup</Link>
        <Link to="/Adminlogin" className="text-lg text-white hover:font-bold hover:text-[#FFD700] transition">AdminLogin</Link>
      </div>
    </nav>
  );
};

export default Header;
