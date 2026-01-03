import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase/firebase";
import { collection, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";

const Viewcart = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    if (!currentUser) return;

    const fetchCart = async () => {
      const cartCollection = collection(db, "carts", currentUser.uid, "items");
      const cartSnapshot = await getDocs(cartCollection);
      const cartList = cartSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setCartItems(cartList);
    };

    fetchCart();
  }, [currentUser]);

  const updateQuantity = async (id, type) => {
    const itemRef = doc(db, "carts", currentUser.uid, "items", id);
    const updatedItems = cartItems.map((item) =>
      item.id === id
        ? { ...item, quantity: type === "increase" ? item.quantity + 1 : Math.max(1, item.quantity - 1) }
        : item
    );

    setCartItems(updatedItems);

    const itemToUpdate = updatedItems.find((item) => item.id === id);
    await updateDoc(itemRef, { quantity: itemToUpdate.quantity });
  };

  const removeItem = async (id) => {
    const itemRef = doc(db, "carts", currentUser.uid, "items", id);
    await deleteDoc(itemRef);
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4 md:p-6">
      <motion.div 
        initial={{ opacity: 0, y: -50 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }} 
        className="w-full max-w-4xl bg-white p-4 md:p-6 rounded-lg shadow-lg overflow-x-auto"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 md:mb-6 text-center">🛒 Your Cart</h2>

        {cartItems.length === 0 ? (
          <p className="text-center text-gray-600">Your cart is empty.</p>
        ) : (
          <>
            <div className="w-full overflow-x-auto">
              <table className="min-w-full border-collapse border border-gray-300 text-left">
                <thead>
                  <tr className="bg-gray-200 text-gray-700 text-sm md:text-base">
                    <th className="p-2 md:p-3 border border-gray-300">Item</th>
                    <th className="p-2 md:p-3 border border-gray-300 text-center">Quantity</th>
                    <th className="p-2 md:p-3 border border-gray-300 text-right">Price</th>
                    <th className="p-2 md:p-3 border border-gray-300 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.id} className="border border-gray-300 text-sm md:text-base">
                      <td className="p-2 md:p-3">{item.name}</td>
                      <td className="p-2 md:p-3 flex items-center justify-center">
                        <button
                          onClick={() => updateQuantity(item.id, "decrease")}
                          className="bg-gray-300 px-2 py-1 rounded-l text-lg"
                        >
                          -
                        </button>
                        <span className="mx-2 md:mx-3 text-lg">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, "increase")}
                          className="bg-gray-300 px-2 py-1 rounded-r text-lg"
                        >
                          +
                        </button>
                      </td>
                      <td className="p-2 md:p-3 text-right">₹{item.price * item.quantity}</td>
                      <td className="p-2 md:p-3 text-center">
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="bg-red-500 text-white px-2 md:px-3 py-1 rounded hover:bg-red-600 text-xs md:text-base"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 text-right">
              <h3 className="text-xl md:text-2xl font-semibold">Total Amount: ₹{totalPrice}</h3>
              <button
                onClick={() => navigate("/payment", { state: { cartItems, totalPrice } })}
                className="mt-4 bg-green-800 text-white px-4 md:px-6 py-2 rounded hover:bg-green-900 text-sm md:text-base"
              >
                Proceed to Buy
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default Viewcart;
