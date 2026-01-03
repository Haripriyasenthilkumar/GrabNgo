import React from "react";
import { useNavigate } from "react-router-dom";

// Import images
import dosa from "../assets/dosa.jpg";
import lemonrice from "../assets/lemonrice.jpg";
import parotta from "../assets/parotta.jpg";
import tea from "../assets/tea.jpg";
import rosemilk from "../assets/rosemilk.jpg";
import normalsamosa from "../assets/normalsamosa.jpg";

// Food items array
const foodItems = [
  { id: 1, name: "Breakfast", image: dosa, route: "/breakfast" },
  { id: 2, name: "Rice", image: lemonrice, route: "/rice" },
  { id: 3, name: "Fastfood", image: parotta, route: "/fastfood" },
  { id: 4, name: "Hot Drinks", image: tea, route: "/hotdrinks" },
  { id: 5, name: "Cool Drinks", image: rosemilk, route: "/cooldrinks" },
  { id: 6, name: "Snacks", image: normalsamosa, route: "/snacks" },
];

const Foodcategories = () => {
  const navigate = useNavigate();

  // Define handleFoodClick function
  const handleFoodClick = (route) => {
    navigate(route); // Navigate to the given route
  };

  return (
    <div className="bg-gray-100 py-30 px-10">
      <h2 className="text-4xl font-bold text-gray-800 mb-10 text-center">What's on your mind?</h2>

      {/* Adjust grid to always show 1 item per row on mobile and 3 items on larger screens */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
        {foodItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center cursor-pointer group"
            onClick={() => handleFoodClick(item.route)} // Use handleFoodClick to navigate
          >
            <div className="w-40 h-40 sm:w-60 sm:h-60 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-gray-300 shadow-md transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-2xl group-hover:border-blue-500">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
              />
            </div>
            <p className="mt-5 text-lg font-bold text-gray-700 group-hover:text-blue-600 transition-all duration-300 ease-in-out">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Foodcategories;
