import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const offers = [
  {
    title: "Fresh & Hygienic Food",
    description:
      "We prepare all our meals with fresh, high-quality ingredients while maintaining top hygiene standards.",
    icon: "✅",
  },
  {
    title: "Pre-Order & Scheduled Pickup",
    description:
      "Busy schedule? No problem! Pre-order your meal and set a convenient pickup time to avoid waiting.",
    icon: "⏳",
  },
  {
    title: "Secure Payments",
    description:
      "We prioritize your security with end-to-end encrypted transactions. Pay easily via UPI & Wallets (Google Pay, PhonePe, Paytm) or Razorpay.",
    icon: "🔒",
  },
  {
    title: "Daily Specials & Meal Plans",
    description:
      "Enjoy exciting daily specials and subscribe to meal plans for a convenient, budget-friendly dining experience.",
    icon: "🏷️",
  },
  {
    title: "Real-Time Order Tracking",
    description:
      "Stay updated with your order status in real time, from preparation to pickup.",
    icon: "🔍",
  },
  {
    title: "Food Procurement & Quality",
    description:
      "We source our ingredients from trusted suppliers, ensuring freshness, sustainability, and quality in every bite.",
    icon: "📦",
  },
];

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % offers.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + offers.length) % offers.length
    );
  };

  return (
    <div className="flex flex-col items-center justify-center w-full py-12 bg-gray-950 text-white">
      <h2 className="text-4xl font-bold mb-6">🍽️ What We Offer</h2>

      <div className="relative w-[90%] max-w-xl p-6">
        {/* Carousel Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="bg-gray-800 p-6 rounded-lg shadow-xl text-center flex flex-col items-center"
          >
            <span className="text-5xl">{offers[currentIndex].icon}</span>
            <h3 className="text-2xl font-semibold mt-3">
              {offers[currentIndex].title}
            </h3>
            <p className="text-lg mt-3">{offers[currentIndex].description}</p>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-6">
          <button
            onClick={prevSlide}
            className="bg-yellow-500 text-white px-4 py-2 rounded-full shadow-lg hover:bg-yellow-600 transition text-2xl"
          >
            ◀
          </button>
          <div className="flex space-x-2">
            {offers.map((_, index) => (
              <div
                key={index}
                className={`h-3 w-3 rounded-full ${
                  index === currentIndex ? "bg-yellow-500" : "bg-gray-600"
                }`}
              ></div>
            ))}
          </div>
          <button
            onClick={nextSlide}
            className="bg-yellow-500 text-white px-4 py-2 rounded-full shadow-lg hover:bg-yellow-600 transition text-2xl"
          >
            ▶
          </button>
        </div>
      </div>
    </div>
  );
};

export default Carousel;
