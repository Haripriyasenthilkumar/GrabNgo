import { useNavigate } from "react-router-dom"; // Import useNavigate
import React, { useState } from "react";

const Canteen2 = () => {
  const navigate = useNavigate(); // Initialize navigation function

  // ✅ Make sure foodItems is defined inside the component
  const foodItems = [
    {
      id: 1,
      name: "Mushroom Puffs",
      price: 25,
      description: "A crispy and flaky pastry filled with a deliciously seasoned mushroom stuffing.",
      image: "./src/assets/mushroompuffs.jpg",
    },
    {
      id: 2,
      name: "Paneer Puffs",
      price: 20,
      description: "A crispy and flaky pastry filled with a deliciously seasoned paneer stuffing.",
      image: "./src/assets/pannerpuffs.jpg",
    },
    {
      id: 3,
      name: "Samosa",
      price: 7,
      description: "A crispy, golden-fried pastry filled with a flavorful mixture of spiced potatoes and peas.",
      image: "./src/assets/normalsamosa.jpg",
    },
    {
      id: 4,
      name: "Pani Puri",
      price: 40,
      description: "A crispy, hollow puri filled with spicy, tangy water, mashed potatoes, and chickpeas.",
      image: "./src/assets/panipuri.jpg",
    },
    {
      id: 5,
      name: "Masala Puri",
      price: 40,
      description: "A spicy and tangy street food made with crushed puris, spicy peas curry, and toppings like onions and sev.",
      image: "./src/assets/masalapuri.jpg",
    },
    {
      id: 6,
      name: "Maggie",
      price: 30,
      description: "A quick and tasty instant noodle dish, cooked with spices and vegetables.",
      image: "./src/assets/maggie.jpg",
    },
    {
        id: 7,
        name: "Samosa",
        price: 7,
        description: "A crispy, golden-fried pastry filled with a flavorful mixture of spiced potatoes and peas, offering a perfect crunchy and savory bite.",
        image: "./src/assets/normalsamosa.jpg",
      },
      {
        id: 8,
        name: "Aloo Samosa",
        price: 12,
        description: "A crispy, golden-fried pastry stuffed with a deliciously spiced potato filling, delivering a perfect blend of crunch and flavor in every bite.",
        image: "./src/assets/aloosamosa.jpg",
      },
      {
          id: 9,
          name: "Boli",
          price: 10,
          description: "A soft and sweet Indian delicacy made with flour, lentils, and jaggery, offering a rich, melt-in-the-mouth texture with a hint of cardamom.",
          image: "./src/assets/boli.jpg",
        },
        {
          id: 10,
          name: "Nabati Cheese Wafer",
          price: 10,
          description: "A crispy and creamy wafer snack layered with rich cheese filling, offering a perfect balance of crunch and savory flavor.",
          image: "./src/assets/nabati1.jpg",
        },
        {
          id: 11,
          name: "Nabati Chocolate",
          price: 10,
          description: "A crispy wafer snack filled with smooth and rich chocolate cream, delivering a delightful blend of crunch and sweetness in every bite.",
          image: "./src/assets/nabati2.jpg",
        },
        {
          id: 12,
          name: "Nabati Pink Lava",
          price: 10,
          description: "A crispy wafer snack with a creamy, sweet strawberry filling, offering a deliciously smooth and fruity flavor in every bite.",
          image: "./src/assets/nabati3.jpg",
        },
        {
          id: 13,
          name: "Nabati Strawberry cheese wafer",
          price: 10,
          description: "A crispy wafer filled with a delightful blend of sweet strawberry and creamy cheese, creating a perfect balance of fruity and savory flavors.",
          image: "./src/assets/nabati4.jpg",
        },
        {
          id: 14,
          name: "Bingo",
          price: 10,
          description: "A crunchy and flavorful snack with a bold mix of spices, delivering the perfect balance of taste and crispiness in every bite.",
          image: "./src/assets/bingo.jpg",
        },
        {
          id: 15,
          name: "Happy Happy biscuit",
          price: 5,
          description: "A delicious and crunchy biscuit topped with rich chocolate, offering a perfect blend of sweetness and texture in every bite..",
          image: "./src/assets/happy.jpg",
        },
        { 
          id: 16,
          name: "Tea",
          price: 10,
          description: "A warm and refreshing beverage...", 
          image: "./src/assets/Tea.jpg" },
        { 
            id: 17,
             name: "Coffee",
              price: 12,
               description: "A rich and aromatic beverage...",
                image: "./src/assets/coffee.jpg"
             },
    
  ];

  const [cart, setCart] = useState({});

  const addToCart = (item) => {
    setCart((prevCart) => ({
      ...prevCart,
      [item.id]: (prevCart[item.id] || 0) + 1,
    }));
  };

  const removeFromCart = (item) => {
    setCart((prevCart) => {
      const updatedCart = { ...prevCart };
      if (updatedCart[item.id] > 1) {
        updatedCart[item.id] -= 1;
      } else {
        delete updatedCart[item.id];
      }
      return updatedCart;
    });
  };

  return (
    <div className="bg-gray-100 min-h-screen p-30">
      {/* Header */}
      <div className="max-w-4xl mx-auto bg-white shadow-md p-6 rounded-md">
        <h2 className="text-5xl font-bold text-orange-600">GrabNgo</h2>
        <p className="text-gray-500 font-bold">Click! Order! Enjoy!</p>
      </div>

      {/* Food Menu */}
      <div className="max-w-4xl mx-auto mt-4 bg-white shadow-md p-6 rounded-md">
        <h3 className="text-xl font-semibold text-gray-700">
          Recommended ({foodItems.length})
        </h3>

        {foodItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between border-b py-4">
            <div>
              <h4 className="font-medium text-red-500 text-2xl">{item.name}</h4>
              <p className="text-gray-500">{item.description}</p>
              <p className="text-green-600 font-bold text-2xl">₹{item.price}</p>
            </div>

            <div className="flex flex-col items-center">
              <img src={item.image} alt={item.name} className="w-50 h-50 rounded-md object-cover mb-2" />

              {cart[item.id] ? (
                <div className="flex items-center space-x-2 border border-gray-400 rounded-md p-1">
                  <button onClick={() => removeFromCart(item)} className="px-2 text-lg font-bold text-gray-700">
                    −
                  </button>
                  <span className="px-2">{cart[item.id]}</span>
                  <button onClick={() => addToCart(item)} className="px-2 text-lg font-bold text-green-700">
                    +
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => addToCart(item)}
                  className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"
                >
                  ADD
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Cart Section */}
      {Object.keys(cart).length > 0 && (
        <div className="fixed bottom-0 left-0 w-full bg-green-600 text-white p-4 flex justify-between items-center">
          <p>{Object.values(cart).reduce((a, b) => a + b, 0)} item(s) added</p>
          <button
            className="bg-green-800 px-4 py-2 rounded-md"
            onClick={() => navigate("/payment")} // Navigate to Payment.jsx
          >
            VIEW CART
          </button>
        </div>
      )}
    </div>
  );
};

export default Canteen2;
