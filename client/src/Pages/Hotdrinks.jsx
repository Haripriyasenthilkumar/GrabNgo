import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase/firebase";
import { useAuth } from "@/context/AuthContext";
import { doc, getDoc, setDoc, updateDoc, collection, getDocs } from "firebase/firestore";

const Hotdrinks = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [cart, setCart] = useState({});

  const foodItems = [
    { id: "hot_1", name: "Tea", price: 10, description: "Refreshing tea to soothe your soul.", image: "./src/assets/Tea.jpg" },
    { id: "hot_2", name: "Coffee", price: 12, description: "Aromatic coffee to kickstart your day.", image: "./src/assets/coffee.jpg" },
    { id: "hot_3", name: "Black Tea", price: 15, description: "Strong black tea with rich flavors.", image: "./src/assets/blacktea.jpg" },
    { id: "hot_4", name: "Black Coffee", price: 20, description: "Pure black coffee, bold and robust.", image: "./src/assets/blackcoffee.jpeg" },
    { id: "hot_5", name: "Green Tea", price: 25, description: "Refreshing green tea infused with delicate herbal notes.", image: "./src/assets/green.jpg" },
    { id: "hot_6", name: "Lemon Tea", price: 20, description: "Refreshing brew infused with zesty lemon notes.", image: "./src/assets/lemontea.jpg" },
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

    const itemRef = doc(db, "carts", currentUser.uid, "items", item.id);
    try {
      const cartSnap = await getDoc(itemRef);

      if (cartSnap.exists()) {
        const updatedQuantity = cartSnap.data().quantity + 1;
        await updateDoc(itemRef, { quantity: updatedQuantity });
        setCart((prev) => ({ ...prev, [item.id]: updatedQuantity }));
      } else {
        await setDoc(itemRef, {
          name: item.name,
          price: item.price,
          quantity: 1,
        });
        setCart((prev) => ({ ...prev, [item.id]: 1 }));
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  const removeFromCart = async (item) => {
    if (!currentUser) return;

    const itemRef = doc(db, "carts", currentUser.uid, "items", item.id);
    try {
      const cartSnap = await getDoc(itemRef);
      if (!cartSnap.exists()) return;

      const updatedQuantity = cartSnap.data().quantity - 1;

      if (updatedQuantity <= 0) {
        await updateDoc(itemRef, { quantity: 0 });
        setCart((prev) => {
          const newCart = { ...prev };
          delete newCart[item.id];
          return newCart;
        });
      } else {
        await updateDoc(itemRef, { quantity: updatedQuantity });
        setCart((prev) => ({ ...prev, [item.id]: updatedQuantity }));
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
        <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Hot Drinks</h3>
        <p className="text-gray-600 mt-2">
          Warm your soul with our comforting hot beverages — cozy up and sip away!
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

export default Hotdrinks;
