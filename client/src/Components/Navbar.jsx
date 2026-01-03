import React from 'react';
import { Link, useNavigate, useLocation } from "react-router-dom";
import GrabNgo from "/src/assets/GrabNgo.jpg";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase"; 
import { ArrowLeft } from "lucide-react";

const Navbar = () => {
  const { currentUser, profile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const adminRoutes = ["/Adminlogin", "/Admindashboard", "/orderstable", "/deliveredorders"];

  if (adminRoutes.includes(location.pathname)) return null;

  return (
    <header className="bg-[#213933] py-1 shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center px-4  sm:px-6  gap-2 sm:gap-0">
        
        {/* Left side: Back Arrow + Logo */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {location.pathname !== "/" && (
            <button onClick={handleGoBack} className="text-white hover:text-yellow-400 transition">
              <ArrowLeft size={24} />
            </button>
          )}

          <Link to="/" className="flex items-center space-x-2">
            <img
              src={GrabNgo}
              alt="Logo"
              className="w-10 h-10 sm:w-14 sm:h-14 rounded-full border-2 border-white shadow-lg"
            />
            <span className="text-[#E6D889] font-bold text-xl sm:text-2xl">GrabNgo</span>
          </Link>
        </div>

        {/* Right side: User Info / Login */}
        <div className="flex items-center gap-2 sm:gap-4 mt-2 sm:mt-0 sm:flex-row flex-col">
          {currentUser ? (
            <div className="flex items-center gap-2">
              {/* Username */}
              <span className="text-[#E6D889] font-semibold text-sm sm:text-md whitespace-nowrap max-w-[150px] overflow-hidden text-ellipsis">
                👤 {profile?.name || currentUser.email}
              </span>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-3 sm:px-4 py-1 rounded font-semibold text-sm sm:text-base hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-[#E6D889] text-[#213933] px-3 sm:px-4 py-1 rounded font-semibold text-sm sm:text-base hover:bg-yellow-400"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
