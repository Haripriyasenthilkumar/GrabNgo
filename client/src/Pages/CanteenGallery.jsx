import React from "react"; 
import { Link } from "react-router-dom";
import canteen1 from "../assets/canteen1.jpg"; 
import canteen2 from "../assets/canteen2.jpg"; 
import { useNavigate } from "react-router-dom";

export default function CanteenGallery() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-grabngoGreen text-grabngoWhite flex flex-col justify-between pt-24">
      {/* Header */}
      <header className="bg-grabngoBeige text-grabngoGreen p-6 text-center text-3xl font-bold shadow-md mt-6">
        Explore Our Canteens
      </header>

      {/* Canteen Image Section */}
      <div className="flex flex-wrap justify-center items-center gap-12 px-6 py-10">
        {/* First Image with Link */}
        <Link to="/foodcategories">
          <div className="bg-grabngoWhite p-6 rounded-2xl shadow-xl border-4 border-grabngoBeige transform transition duration-300 
                          w-[20rem] sm:w-[24rem] md:w-[28rem] h-[20rem] sm:h-[22rem] flex items-center justify-center overflow-hidden
                          hover:scale-105 hover:shadow-[0_0_20px_5px_rgba(110,90,50,0.9)] cursor-pointer">
            <img
              src={canteen1} 
              alt="Canteen 1"
              className="w-full h-full object-contain rounded-lg p-2"
            />
          </div>
        </Link>

        {/* Second Image with Link */}
        <Link to="/canteen2">
          <div className="bg-grabngoWhite p-6 rounded-2xl shadow-xl border-4 border-grabngoBeige transform transition duration-300 
                          w-[20rem] sm:w-[24rem] md:w-[28rem] h-[20rem] sm:h-[22rem] flex items-center justify-center overflow-hidden
                          hover:scale-105 hover:shadow-[0_0_20px_5px_rgba(110,90,50,0.9)] cursor-pointer">
            <img
              src={canteen2} 
              alt="Canteen 2"
              className="w-full h-full object-contain rounded-lg p-2"
            />
          </div>
        </Link>
      </div>

      {/* Footer */}
      <footer className="bg-grabngoBeige text-grabngoGreen text-center py-5 text-lg">
        <p>&copy; 2025 Canteen Gallery. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
