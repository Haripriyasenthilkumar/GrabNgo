import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase/firebase";
import { useAuth } from "@/context/AuthContext";
import {
  doc,
  setDoc,
  updateDoc,
  getDoc,
  collection,
  getDocs,
} from "firebase/firestore";

const Breakfast = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [cart, setCart] = useState({});

  const foodItems = [
    {
      id: "breakfast_1",
      name: "Dosa",
      price: 40,
      description: "Crispy rice pancake.",
      image: "./src/assets/dosa.jpg",
    },
    {
      id: "breakfast_2",
      name: "Idly",
      price: 30,
      description: "Steamed rice cake.",
      image: "./src/assets/idly.jpg",
    },
    {
      id: "breakfast_3",
      name: "Vada",
      price: 10,
      description: "Crispy lentil fritter.",
      image: "./src/assets/vada.jpg",
    },
    {
      id: "breakfast_4",
      name: "Upma",
      price: 30,
      description: "Savory roasted semolina cooked with veggies and spices.",
      image: "./src/assets/upma.jpg",
    },
    {
      id: "breakfast_5",
      name: "KothuParotta",
      price: 40,
      description: "Flaky parotta minced and tossed with flavorful spices, curry, and vegetables.",
      image: "./src/assets/kothuparotta.jpg",
    },
    {
      id: "breakfast_6",
      name: "Podi Idly",
      price: 30,
      description: "Soft idlis tossed with flavorful spiced podi and ghee for a delicious burst of flavor.",
      image: "./src/assets/podiidly.jpg",
    },
    {
      id: "breakfast_7",
      name: "Onion uthappam",
      price: 50,
      description: "Soft, fluffy pancake topped with caramelized onions and a hint of spice.",
      image: "./src/assets/onion.jpg",
    },
    {
      id: "breakfast_8",
      name: "pongal",
      price: 35,
      description: "Creamy rice and lentil blend, tempered with spices and ghee.",
      image: "./src/assets/pongal.jpg",
    },
    {
      id: "breakfast_9",
      name: "Poori",
      price: 35,
      description: "Golden, puffy bread fried to crisp and airy perfection.",
      image: "./src/assets/poori.jpg",
    },
  ];

  useEffect(() => {
    const fetchCart = async () => {
      if (!currentUser) return;

      try {
        const itemsRef = collection(db, "carts", currentUser.uid, "items");
        const querySnapshot = await getDocs(itemsRef);

        const cartData = {};
        querySnapshot.forEach((doc) => {
          cartData[doc.id] = doc.data().quantity;
        });

        setCart(cartData);
      } catch (error) {
        console.error("Error fetching cart:", error);
      }
    };

    fetchCart();
  }, [currentUser]);

  const addToCart = async (item) => {
    if (!currentUser) {
      alert("Please log in to add items to the cart");
      navigate("/login");
      return;
    }

    const cartRef = doc(db, "carts", currentUser.uid, "items", item.id);
    try {
      const cartSnap = await getDoc(cartRef);

      if (cartSnap.exists()) {
        const updatedQuantity = cartSnap.data().quantity + 1;
        await updateDoc(cartRef, { quantity: updatedQuantity });
        setCart((prev) => ({
          ...prev,
          [item.id]: updatedQuantity,
        }));
      } else {
        await setDoc(cartRef, {
          name: item.name,
          price: item.price,
          quantity: 1,
        });
        setCart((prev) => ({
          ...prev,
          [item.id]: 1,
        }));
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  const removeFromCart = async (item) => {
    if (!currentUser) return;

    const cartRef = doc(db, "carts", currentUser.uid, "items", item.id);
    try {
      const cartSnap = await getDoc(cartRef);
      if (!cartSnap.exists()) return;

      const updatedQuantity = cartSnap.data().quantity - 1;

      if (updatedQuantity <= 0) {
        await updateDoc(cartRef, { quantity: 0 });
        setCart((prev) => {
          const updatedCart = { ...prev };
          delete updatedCart[item.id];
          return updatedCart;
        });
      } else {
        await updateDoc(cartRef, { quantity: updatedQuantity });
        setCart((prev) => ({
          ...prev,
          [item.id]: updatedQuantity,
        }));
      }
    } catch (error) {
      console.error("Error removing from cart:", error);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto my-10 bg-white shadow-md p-6 rounded-md">
        <h2 className="text-4xl md:text-5xl font-bold text-orange-600">GrabNgo</h2>
        <p className="text-gray-500 font-bold">Click! Order! Enjoy!</p>
      </div>

      {/* Description */}
      <div className="max-w-7xl mx-auto bg-white shadow-md p-6 rounded-md mt-6">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Delicious Breakfast</h3>
        <p className="text-gray-600 mt-2">
          Start your day right with our hot, fresh and flavorful breakfast options!
        </p>
      </div>

      {/* Menu */}
      <div className="max-w-7xl mx-auto mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {foodItems.map((item) => (
          <div key={item.id} className="bg-white shadow-md rounded-md p-4 flex flex-col justify-between">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-70 object-cover rounded-md mb-4"
            />
            <div>
              <h4 className="text-xl font-semibold text-red-500">{item.name}</h4>
              <p className="text-gray-600 text-sm mb-2">{item.description}</p>
              <p className="text-green-600 font-bold text-lg mb-2">₹{item.price}</p>
            </div>
            {cart[item.id] ? (
              <div className="flex items-center justify-center space-x-4 mt-2">
                <button
                  onClick={() => removeFromCart(item)}
                  className="px-3 py-1 text-lg font-bold text-gray-700 border rounded-md"
                >
                  −
                </button>
                <span className="px-2">{cart[item.id]}</span>
                <button
                  onClick={() => addToCart(item)}
                  className="px-3 py-1 text-lg font-bold text-green-700 border rounded-md"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                onClick={() => addToCart(item)}
                className="mt-2 bg-green-500 text-white w-full py-2 rounded-md hover:bg-green-600 transition"
              >
                ADD
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Cart Bar */}
      {Object.keys(cart).length > 0 && (
        <div className="fixed bottom-0 left-0 w-full bg-green-600 text-white p-4 flex justify-between items-center">
          <p>{Object.values(cart).reduce((a, b) => a + b, 0)} item(s) added</p>
          <button
            onClick={() => navigate("/viewcart")}
            className="bg-green-800 px-4 py-2 rounded-md"
          >
            VIEW CART
          </button>
        </div>
      )}
    </div>
  );
};

export default Breakfast;
