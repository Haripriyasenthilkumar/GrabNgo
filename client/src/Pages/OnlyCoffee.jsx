import React from "react";

export default function OnlyCoffee() {
  return (
    <div className="min-h-screen bg-grabngoGreen text-grabngoWhite flex flex-col justify-between">
      {/* Header */}
      <header className="bg-grabngoBeige text-grabngoGreen p-6 text-center text-3xl font-bold shadow-md">
        Welcome to OnlyCoffee
      </header>

      {/* Canteen Sections (6 Boxes) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 p-12 mx-auto max-w-7xl">
        {[
          "Breakfast Specials",
          "Lunch Combos",
          "Evening Snacks",
          "Desserts & Sweets",
          "Beverages & Drinks",
          "Chef’s Special",
        ].map((title, index) => (
          <div
            key={index}
            className="bg-grabngoWhite p-10 rounded-2xl shadow-xl border-4 border-grabngoBeige transform transition duration-300 w-72 h-40 flex items-center justify-center text-2xl font-semibold text-center 
                       hover:scale-110 hover:bg-grabngoBeige hover:text-grabngoGreen 
                       hover:shadow-[0_0_20px_5px_rgba(255,215,0,0.8)]" // Lightning Glow Effect
          >
            {title}
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="bg-grabngoBeige text-grabngoGreen text-center py-5 text-lg">
        <p>&copy; 2025 OnlyCoffee. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
