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

const Fastfood = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [cart, setCart] = useState({});

  const foodItems = [
    {
      id: "fastfood_1",
      name: "Parotta",
      price: 40,
      description: "A flaky, layered flatbread made from refined wheat flour.",
      image: "./src/assets/parotta.jpg",
    },
    {
      id: "fastfood_2",
      name: "Noodles",
      price: 50,
      description: "Noodles with vegetables, sauces, and spices.",
      image: "./src/assets/Noodles.jpg",
    },
    {
      id: "fastfood_3",
      name: "Pani Puri",
      price: 40,
      description: "Crispy puris filled with tangy water and potatoes.",
      image: "./src/assets/panipuri.jpg",
    },
    {
      id: "fastfood_4",
      name: "Masala Puri",
      price: 40,
      description: "Crushed puris with spicy peas curry and toppings.",
      image: "./src/assets/masalapuri.jpg",
    },
    {
      id: "fastfood_5",
      name: "Maggie",
      price: 30,
      description: "Tasty instant noodles with spices and veggies.",
      image: "./src/assets/maggie.jpg",
    },
    {
      id: "fastfood_6",
      name: "Sand wich",
      price: 35,
      description: "Soft bread filled with fresh veggies, savory spreads, and hearty goodness.",
      image: "./src/assets/sandwich.jpg",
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
        <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Tasty Fast Food</h3>
        <p className="text-gray-600 mt-2">
          Treat yourself to our tempting fast-food favorites — fast, flavorful, and fantastic!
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

export default Fastfood;
