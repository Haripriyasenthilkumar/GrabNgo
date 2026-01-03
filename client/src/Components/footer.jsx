import React from "react";
import { Link, useLocation } from "react-router-dom"; // ✅ Add useLocation
import GrabNgo from "/src/assets/GrabNgo.jpg"; // Ensure the image path is correct

const Footer = () => {
  const location = useLocation();
  const adminRoutes = ["/Adminlogin", "/Admindashboard", "/orderstable","/deliveredorders"];

  // ✅ Don't render footer on admin pages
  if (adminRoutes.includes(location.pathname)) return null;

  return (
    <footer className="bg-[#213933] text-white py-12 w-full">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <div className="text-center md:text-left flex-1 md:ml-8">
            <Link
              to="/"
              className="text-4xl font-bold text-[#FFD700] transition duration-300 hover:text-[#f4c400] hover:scale-105"
            >
              GrabNgo
            </Link>
            <p className="text-gray-400 text-sm mt-2">Delicious food, delivered fast!</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left items-center">
          <div className="md:ml-8">
            <h2 className="text-xl font-semibold text-[#FFD700] mb-3">About Us</h2>
            <p className="text-gray-400 text-sm">
              Welcome to GrabNgo! We serve fresh and delicious food with the best quality ingredients.
            </p>
          </div>

          <div className="md:ml-8">
            <h2 className="text-xl font-semibold text-[#FFD700] mb-3">Quick Links</h2>
            <ul className="text-gray-400 text-sm space-y-2">
              <li><Link to="/" className="hover:text-[#FFD700]">Home</Link></li>
              <li><Link to="/foodcategories" className="hover:text-[#FFD700]">Menu</Link></li>
              <li><Link to="/viewcart" className="hover:text-[#FFD700]">Cart</Link></li>
              <li><Link to="/contact" className="hover:text-[#FFD700]">Contact</Link></li>
            </ul>
          </div>

          <div className="md:ml-8">
            <h2 className="text-xl font-semibold text-[#FFD700] mb-3">Contact Us</h2>
            <p className="text-gray-400 text-sm">📍 College Canteen, Kumbakonam</p>
            <p className="text-gray-400 text-sm">
              📞 <a href="tel:+911234567890" className="hover:text-[#FFD700]">+91 8883030409</a>
            </p>
            <p className="text-gray-400 text-sm">
              📧 <a href="mailto:grabngo20@gmail.com" className="hover:text-[#FFD700]">contact@grabngo.com</a>
            </p>
          </div>

          <div className="flex justify-center md:justify-end md:-ml-10">
            <div className="w-40 h-40 rounded-full border-4 border-[#FFD700] overflow-hidden transition duration-300 hover:scale-110 hover:border-[#f4c400]">
              <img src={GrabNgo} alt="GrabNgo Logo" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-4 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} GrabNgo. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
