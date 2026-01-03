import React, { useState } from "react";
import { motion } from "framer-motion";
import { Coffee, ShoppingCart, Leaf, Utensils, Star } from "lucide-react";
import { CheckCircle, Truck, CreditCard } from "lucide-react";
import { Link } from "react-router-dom";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import GrabNgo from "/src/assets/GrabNgo.jpg";

const slides = [
  {
    image: "/bimg1.jpg",
    title: "Melty & Cheesy",
    highlight: "Pizza",
    description: "Include in cheesy, oven-fresh pizza topped with your favorites.",
  },
  {
    image: "https://t3.ftcdn.net/jpg/09/43/49/84/360_F_943498451_86wXWxd3ybsZPOUd3DgBpYfRLWVlSpES.jpg",
    title: "Love Slurping?",
    highlight: "Noodles",
    description: "Delicious, hot, and full of flavors, made just for you.",
  },
  {
    image: "https://images.squarespace-cdn.com/content/v1/612d4825ee7c3b7ba3e215b7/1664429824786-LS36NN76WGEAM27GBOSZ/samosa.jpg",
    title: "Crispy & Spicy",
    highlight: "Samosa",
    description: "Golden fried, stuffed with delicious fillings, a perfect snack!",
  },
  {
    image: "https://images.onlymyhealth.com/imported/images/2024/September/06_Sep_2024/mn.jpg",
    title: "Refreshing & Warm",
    highlight: "Tea",
    description: "The perfect cup to refresh your soul and energize your day.",
  },
];

const steps = [
  { id: 1, icon: ShoppingCart, title: "Browse Menu", desc: "Explore our delicious menu and pick your favorites." },
  { id: 2, icon: CreditCard, title: "Place Order", desc: "Add items to your cart and make a secure payment." },
  { id: 3, icon: Utensils, title: "Canteen Prepares", desc: "Our chefs prepare your order fresh and quick!" },
  { id: 4, icon: Truck, title: "Pick Up", desc: "Grab your order from the counter." },
  { id: 5, icon: CheckCircle, title: "Enjoy Your Meal!", desc: "Sit back, relax, and enjoy your tasty meal." },
];

const HeroSection = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    fade: true,
    arrows: true,
  };

  return (
    <>
      <div className="relative w-full h-screen overflow-hidden">
        <Slider {...settings}>
          {slides.map((slide, index) => (
            <div key={index} className="relative w-full h-screen">
              <motion.div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5 }}
              />
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                className="absolute left-6 md:left-16 top-1/3 text-white max-w-lg z-10 px-4"
              >
                <motion.h2
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="text-lg md:text-xl italic"
                >
                  {slide.title}
                </motion.h2>
                <motion.h1
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 1 }}
                  className="text-4xl md:text-6xl font-bold"
                >
                  {slide.highlight}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="mt-4 text-sm md:text-base"
                >
                  {slide.description}
                </motion.p>
                <motion.button
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.2, duration: 1 }}
                  className="mt-6 px-6 py-2 border border-yellow-400 text-yellow-400 uppercase text-sm hover:bg-yellow-400 hover:text-black transition"
                >
                  <Link to="/canteengallery">Order Now</Link>
                </motion.button>
              </motion.div>
            </div>
          ))}
        </Slider>
      </div>

      <div className="bg-gray-100 py-16 px-4 sm:px-6 flex flex-col md:flex-row items-center justify-center flex-wrap">
        <motion.div
          className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 overflow-hidden rounded-full shadow-lg md:mr-16 mb-8 md:mb-0"
          whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px rgba(34, 197, 94, 0.8)" }}
        >
          <img src={GrabNgo} alt="GrabNgo Logo" className="w-full h-full object-cover" />
        </motion.div>
        <div id="about" className="text-center md:text-left max-w-xl px-4">
          <motion.h2 className="text-3xl sm:text-4xl font-bold text-gray-800" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            About <span className="text-green-500">GrabNgo</span>
          </motion.h2>
          <motion.p className="mt-4 text-base sm:text-lg text-gray-600" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 1 }}>
            <span className="text-green-500">GrabNgo</span>is more than just a food ordering platform – it’s a revolution in 
      quick-service dining. Our mission is to provide delicious, fresh, and affordable
      meals on the go, without the hassle of long waits or complicated orders.
      Whether you're rushing to work, craving a quick bite, or planning a cozy meal at home, 
      we bring your favorite food straight to you, fast and fresh.
          </motion.p>
          <div className="mt-8 flex flex-col items-center md:items-start gap-3">
            {[ShoppingCart, Coffee, Leaf, Star].map((Icon, i) => (
              <motion.div
                key={i}
                className="flex items-center space-x-3 p-3 w-full max-w-md bg-white rounded-lg shadow-md hover:bg-green-100 transition duration-300"
                whileHover={{ scale: 1.05 }}
              >
                <Icon className="text-green-500" size={28} />
                <span className="text-gray-700 font-semibold text-base">
                  {
                    ["Seamless Ordering Experience", "Premium, Fresh Ingredients", "Eco-Friendly Packaging", "Top-Rated Customer Satisfaction"][i]
                  }
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative py-16 bg-green-900 flex flex-col items-center px-4">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-yellow-50">How It Works</h2>
        <div className="absolute left-1/2 transform -translate-x-1/2 top-50 h-155 w-1 bg-green-500"></div>
        <div className="relative flex flex-col space-y-10 w-full max-w-5xl">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              className={`relative flex items-center px-2 sm:px-4 ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-green-500 rounded-full border-4 border-white shadow-md"></div>
              <div className="bg-yellow-50 p-4 sm:p-6 rounded-lg shadow-md w-[90%] sm:w-80 flex items-center space-x-4 hover:shadow-lg hover:shadow-amber-200 hover:scale-105 transition duration-300">
                <step.icon className="text-amber-950" size={50} />
                <div>
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="text-sm text-brown-700">{step.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="py-16 bg-gray-50 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-8 sm:mb-12" initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            What We <span className="text-green-500">Offer</span>
          </motion.h2>
          <motion.p className="text-base sm:text-lg text-center text-gray-600 mb-8 sm:mb-16 max-w-2xl mx-auto" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }}>
            Discover the seamless experience...
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {[ShoppingCart, CreditCard, CheckCircle].map((Icon, i) => (
              <motion.div
                key={i}
                className="bg-white p-6 sm:p-8 rounded-lg shadow-md text-center hover:shadow-lg transition duration-300"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.4 }}
                viewport={{ once: true }}
              >
                <Icon className="w-12 h-12 mx-auto text-green-500" />
                <h3 className="text-xl font-bold mt-4">
                  {
                    ["Easy Online Ordering", "Secure Payments", "Hassle-Free Pickup"][i]
                  }
                </h3>
                <p className="mt-2 text-gray-600">
                  {
                    [
                      "Browse our menu, place your order, and pay securely online—all in just a few clicks.",
                      "Pay securely with multiple payment options for a hassle-free experience.",
                      "Grab your food at your convenience—no waiting in long queues!",
                    ][i]
                  }
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
